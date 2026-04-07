#!/usr/bin/env python3
"""
Qt desktop dashboard for Tindie sales.
"""

from __future__ import annotations

import json
import os
import re
import secrets
import sys
import webbrowser
from datetime import datetime, timedelta, timezone
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from PySide6.QtCore import QObject, QThread, Qt, Signal
from PySide6.QtGui import QBrush, QColor, QFont, QKeySequence, QShortcut
from PySide6.QtWidgets import (
    QApplication,
    QCheckBox,
    QComboBox,
    QFrame,
    QGridLayout,
    QHBoxLayout,
    QHeaderView,
    QLabel,
    QLineEdit,
    QMainWindow,
    QPushButton,
    QTableWidget,
    QTableWidgetItem,
    QTabWidget,
    QVBoxLayout,
    QWidget,
)

from tindie_sales import (
    BUYER_FIELDS,
    DATE_FIELDS,
    ORDER_ID_FIELDS,
    load_saved_credentials,
    order_address_multiline,
    order_deposited_total,
    order_items_multiline,
    order_paid_total,
    save_credentials,
    fetch_all_orders,
    pick_value,
    shipped_text,
)
from etsy_integration import (
    DEFAULT_REDIRECT_URI,
    DEFAULT_SCOPES,
    EtsyAuthError,
    build_authorize_url,
    exchange_code_for_token,
    extract_authorization_code,
    fetch_recent_etsy_orders,
    generate_pkce_pair,
    load_etsy_settings,
    merge_token_payload,
    save_etsy_settings,
)

SHIPPING_STATUS_FILE = os.path.join(
    os.path.expanduser("~"),
    ".tindie_sales_dashboard",
    "shipping_status.json",
)
TRACKING_LOOKUP_URL = "https://package.place/api/track/"
TRACKING_LOOKUP_TIMEOUT_SECONDS = 12
TRACKING_MAX_CHECKS_PER_REFRESH = 25
TRACKING_RECHECK_INTERVAL = timedelta(hours=12)
TRACKING_FINAL_STATUS = "delivered"
TRACKING_VALID_STATUSES = {"delivered", "in_transit", "unknown"}


def _normalize_tracking_code(value: Any) -> str:
    return re.sub(r"[^A-Za-z0-9]", "", str(value or "").strip()).upper()


def _parse_iso_datetime(value: Any) -> datetime | None:
    text = str(value or "").strip()
    if not text:
        return None
    normalized = text.replace("Z", "+00:00")
    try:
        parsed = datetime.fromisoformat(normalized)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        return parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def _classify_tracking_status(status_text: str) -> str:
    text = (status_text or "").lower()
    if not text:
        return "unknown"

    delivered_keywords = (
        "delivered",
        "delivery confirmed",
        "item delivered",
        "was delivered",
        "signed for",
        "proof of delivery",
    )
    if any(keyword in text for keyword in delivered_keywords):
        return "delivered"

    transit_keywords = (
        "in transit",
        "transit",
        "moving through",
        "out for delivery",
        "arrived at",
        "departed",
        "processed",
        "accepted",
        "picked up",
        "customs",
        "clearance",
    )
    if any(keyword in text for keyword in transit_keywords):
        return "in_transit"

    if "exception" in text or "delivery attempted" in text:
        return "in_transit"

    return "unknown"


def _extract_latest_event_status(payload: dict[str, Any]) -> str | None:
    latest_status = ""
    latest_timestamp: datetime | None = None

    for events in payload.values():
        if not isinstance(events, list):
            continue
        for event in events:
            if not isinstance(event, dict):
                continue
            status_text = str(event.get("status") or "").strip()
            if not status_text:
                continue
            event_time = _parse_iso_datetime(event.get("timestamp"))
            if event_time is None:
                if not latest_status:
                    latest_status = status_text
                continue
            if latest_timestamp is None or event_time > latest_timestamp:
                latest_timestamp = event_time
                latest_status = status_text

    return latest_status or None


def _lookup_tracking_status(tracking_code: str) -> str | None:
    request = Request(
        f"{TRACKING_LOOKUP_URL}{quote(tracking_code)}",
        headers={
            "Accept": "application/json",
            "User-Agent": "TindieSalesDashboard/1.0",
        },
    )
    try:
        with urlopen(request, timeout=TRACKING_LOOKUP_TIMEOUT_SECONDS) as response:
            body = response.read().decode("utf-8", errors="replace")
    except HTTPError as exc:
        if exc.code == 404:
            return None
        return None
    except URLError:
        return None
    except TimeoutError:
        return None

    try:
        payload = json.loads(body)
    except json.JSONDecodeError:
        return None

    if not isinstance(payload, dict) or not payload:
        return None

    status_text = _extract_latest_event_status(payload)
    if not status_text:
        return None
    return _classify_tracking_status(status_text)


def refresh_tracking_cache(
    orders: list[dict[str, Any]],
    existing_cache: dict[str, dict[str, Any]],
) -> tuple[dict[str, dict[str, Any]], dict[str, int]]:
    now = datetime.now(timezone.utc)
    updated_cache = {key: dict(value) for key, value in existing_cache.items() if isinstance(value, dict)}
    codes_to_check: list[str] = []
    seen_codes: set[str] = set()

    for order in orders:
        if shipped_text(order).lower() != "shipped":
            continue
        tracking_code = _normalize_tracking_code(order.get("tracking_code"))
        if not tracking_code or tracking_code in seen_codes:
            continue
        seen_codes.add(tracking_code)
        codes_to_check.append(tracking_code)

    summary = {
        "checked": 0,
        "newly_delivered": 0,
        "skipped_final": 0,
        "skipped_recent": 0,
    }

    for tracking_code in codes_to_check:
        entry = updated_cache.get(tracking_code, {})
        cached_status = str(entry.get("status") or "").strip().lower()
        checked_at = _parse_iso_datetime(entry.get("checked_at"))

        if cached_status == TRACKING_FINAL_STATUS:
            summary["skipped_final"] += 1
            continue
        if checked_at and now - checked_at < TRACKING_RECHECK_INTERVAL:
            summary["skipped_recent"] += 1
            continue
        if summary["checked"] >= TRACKING_MAX_CHECKS_PER_REFRESH:
            continue

        lookup_status = _lookup_tracking_status(tracking_code)
        if lookup_status not in TRACKING_VALID_STATUSES:
            lookup_status = cached_status if cached_status in TRACKING_VALID_STATUSES else "unknown"

        if lookup_status == TRACKING_FINAL_STATUS and cached_status != TRACKING_FINAL_STATUS:
            summary["newly_delivered"] += 1

        updated_cache[tracking_code] = {
            "status": lookup_status,
            "checked_at": now.isoformat(),
            "final": lookup_status == TRACKING_FINAL_STATUS,
        }
        summary["checked"] += 1

    return updated_cache, summary


class FetchWorker(QObject):
    finished = Signal(dict)
    error = Signal(str)

    def __init__(
        self,
        username: str,
        api_key: str,
        tracking_cache: dict[str, dict[str, Any]],
        etsy_settings: dict[str, Any] | None = None,
    ) -> None:
        super().__init__()
        self.username = username
        self.api_key = api_key
        self.tracking_cache = tracking_cache
        self.etsy_settings = etsy_settings or {}

    def run(self) -> None:
        try:
            all_orders, page_count, total_hint = fetch_all_orders(
                username=self.username,
                api_key=self.api_key,
                limit=50,
                max_pages=80,
                shipped=None,
            )
        except (HTTPError, URLError, RuntimeError) as exc:
            self.error.emit(str(exc))
            return
        except Exception as exc:
            self.error.emit(f"Unexpected error: {exc}")
            return

        shipped_orders = [order for order in all_orders if shipped_text(order) == "shipped"]
        pending_orders = [order for order in all_orders if shipped_text(order) != "shipped"]
        tracking_cache_updated, tracking_summary = refresh_tracking_cache(
            shipped_orders,
            self.tracking_cache,
        )
        etsy_orders: list[dict[str, Any]] = []
        etsy_settings_updated: dict[str, Any] | None = None
        etsy_summary: dict[str, Any] = {}

        client_id = str(self.etsy_settings.get("client_id") or "").strip()
        access_token = str(self.etsy_settings.get("access_token") or "").strip()
        if client_id and access_token:
            try:
                etsy_orders, etsy_settings_updated, etsy_summary = fetch_recent_etsy_orders(
                    self.etsy_settings,
                    max_orders=160,
                )
            except EtsyAuthError as exc:
                etsy_summary = {"error": str(exc)}
            except Exception as exc:
                etsy_summary = {"error": f"Etsy sync failed: {exc}"}

        payload = {
            "all_orders": all_orders,
            "shipped_orders": shipped_orders,
            "pending_orders": pending_orders,
            "page_count": page_count,
            "total_hint": total_hint,
            "tracking_cache": tracking_cache_updated,
            "tracking_summary": tracking_summary,
            "etsy_orders": etsy_orders,
            "etsy_settings": etsy_settings_updated or {},
            "etsy_summary": etsy_summary,
        }
        self.finished.emit(payload)


class StatCard(QFrame):
    def __init__(self, title: str) -> None:
        super().__init__()
        self.setObjectName("statCard")
        layout = QVBoxLayout(self)
        layout.setContentsMargins(14, 10, 14, 10)
        layout.setSpacing(2)

        self.title = QLabel(title)
        self.title.setObjectName("statTitle")
        self.value = QLabel("--")
        self.value.setObjectName("statValue")
        self.value.setWordWrap(True)

        layout.addWidget(self.title)
        layout.addWidget(self.value)

    def set_value(self, value: str) -> None:
        self.value.setText(value)


class TindieSalesWindow(QMainWindow):
    def __init__(self) -> None:
        super().__init__()
        self.setWindowTitle("Tindie Sales Dashboard")
        self.resize(1240, 820)
        self.setMinimumSize(1024, 680)

        self.worker_thread: QThread | None = None
        self.worker: FetchWorker | None = None
        self.shortcuts: list[QShortcut] = []
        self.all_orders_cache: list[dict[str, Any]] = []
        self.pending_orders_cache: list[dict[str, Any]] = []
        self.shipped_orders_cache: list[dict[str, Any]] = []
        self.etsy_orders_cache: list[dict[str, Any]] = []
        self.repeat_customer_counts: dict[str, int] = {}
        self.last_refresh_summary: str = "Ready"
        self.shipping_status_overrides, self.tracking_status_cache = self._load_shipping_state()
        self.etsy_settings: dict[str, Any] = load_etsy_settings()
        saved_username, saved_api_key = load_saved_credentials()

        root = QWidget()
        root_layout = QVBoxLayout(root)
        root_layout.setContentsMargins(14, 14, 14, 14)
        root_layout.setSpacing(12)

        header = QFrame()
        header.setObjectName("header")
        header_layout = QVBoxLayout(header)
        header_layout.setContentsMargins(16, 14, 16, 14)
        header_layout.setSpacing(2)
        title = QLabel("Tindie Sales Dashboard")
        title.setObjectName("title")
        subtitle = QLabel("View pending and old (shipped) sales in one place")
        subtitle.setObjectName("subtitle")
        header_layout.addWidget(title)
        header_layout.addWidget(subtitle)
        root_layout.addWidget(header)

        creds = QFrame()
        creds.setObjectName("panel")
        creds_layout = QGridLayout(creds)
        creds_layout.setContentsMargins(14, 12, 14, 12)
        creds_layout.setHorizontalSpacing(10)
        creds_layout.setVerticalSpacing(8)

        creds_layout.addWidget(QLabel("Username"), 0, 0)
        creds_layout.addWidget(QLabel("API Key"), 0, 2)

        self.username_edit = QLineEdit()
        self.username_edit.setPlaceholderText("HarukiToreda")
        self.username_edit.setText(os.getenv("TINDIE_USERNAME", "") or saved_username)
        creds_layout.addWidget(self.username_edit, 1, 0, 1, 2)

        self.api_key_edit = QLineEdit()
        self.api_key_edit.setPlaceholderText("Paste your Tindie API key")
        self.api_key_edit.setEchoMode(QLineEdit.Password)
        self.api_key_edit.setText(os.getenv("TINDIE_API_KEY", "") or saved_api_key)
        creds_layout.addWidget(self.api_key_edit, 1, 2)

        self.show_key_checkbox = QCheckBox("Show key")
        self.show_key_checkbox.toggled.connect(self._toggle_key_visibility)
        creds_layout.addWidget(self.show_key_checkbox, 1, 3, alignment=Qt.AlignVCenter | Qt.AlignLeft)

        self.remember_checkbox = QCheckBox("Remember credentials")
        self.remember_checkbox.setChecked(True)
        creds_layout.addWidget(self.remember_checkbox, 1, 4, alignment=Qt.AlignVCenter | Qt.AlignLeft)

        self.refresh_button = QPushButton("Refresh Sales")
        self.refresh_button.clicked.connect(self.refresh_data)
        creds_layout.addWidget(self.refresh_button, 1, 5)
        creds_layout.setColumnStretch(0, 1)
        creds_layout.setColumnStretch(2, 1)
        root_layout.addWidget(creds)

        etsy_panel = QFrame()
        etsy_panel.setObjectName("panel")
        etsy_layout = QGridLayout(etsy_panel)
        etsy_layout.setContentsMargins(14, 10, 14, 10)
        etsy_layout.setHorizontalSpacing(10)
        etsy_layout.setVerticalSpacing(8)

        etsy_layout.addWidget(QLabel("Etsy App Key"), 0, 0)
        etsy_layout.addWidget(QLabel("Redirect URI"), 0, 1)

        self.etsy_key_edit = QLineEdit()
        self.etsy_key_edit.setPlaceholderText("Etsy API keystring (client_id)")
        self.etsy_key_edit.setText(str(self.etsy_settings.get("client_id") or ""))
        etsy_layout.addWidget(self.etsy_key_edit, 1, 0)

        self.etsy_redirect_edit = QLineEdit()
        self.etsy_redirect_edit.setPlaceholderText(DEFAULT_REDIRECT_URI)
        self.etsy_redirect_edit.setText(
            str(self.etsy_settings.get("redirect_uri") or DEFAULT_REDIRECT_URI)
        )
        etsy_layout.addWidget(self.etsy_redirect_edit, 1, 1)

        self.etsy_start_button = QPushButton("Connect Etsy")
        self.etsy_start_button.clicked.connect(self._start_etsy_connect)
        etsy_layout.addWidget(self.etsy_start_button, 1, 2)

        self.etsy_callback_edit = QLineEdit()
        self.etsy_callback_edit.setPlaceholderText(
            "Paste Etsy callback URL here after approval"
        )
        etsy_layout.addWidget(self.etsy_callback_edit, 2, 0, 1, 2)

        self.etsy_finish_button = QPushButton("Finish Etsy Connect")
        self.etsy_finish_button.clicked.connect(self._finish_etsy_connect)
        etsy_layout.addWidget(self.etsy_finish_button, 2, 2)

        self.etsy_status_label = QLabel("")
        self.etsy_status_label.setObjectName("status")
        etsy_layout.addWidget(self.etsy_status_label, 3, 0, 1, 3)

        root_layout.addWidget(etsy_panel)

        self.status_label = QLabel("Ready")
        self.status_label.setObjectName("status")
        root_layout.addWidget(self.status_label)

        filters = QFrame()
        filters.setObjectName("panel")
        filters_layout = QGridLayout(filters)
        filters_layout.setContentsMargins(14, 10, 14, 10)
        filters_layout.setHorizontalSpacing(10)
        filters_layout.setVerticalSpacing(6)

        filters_layout.addWidget(QLabel("Country"), 0, 0)
        filters_layout.addWidget(QLabel("Shipping"), 0, 1)
        filters_layout.addWidget(QLabel("Buyer"), 0, 2)
        filters_layout.addWidget(QLabel("Items"), 0, 3)
        filters_layout.addWidget(QLabel("Address"), 0, 4)

        self.country_filter = QComboBox()
        self.country_filter.addItem("All Countries")
        self.country_filter.currentTextChanged.connect(self._apply_filters)
        filters_layout.addWidget(self.country_filter, 1, 0)

        self.shipping_filter = QComboBox()
        self.shipping_filter.addItems(
            ["All Shipping", "Not Shipped", "In Transit", "Delivered", "Unknown"]
        )
        self.shipping_filter.currentTextChanged.connect(self._apply_filters)
        filters_layout.addWidget(self.shipping_filter, 1, 1)

        self.buyer_filter = QLineEdit()
        self.buyer_filter.setPlaceholderText("Contains buyer text")
        self.buyer_filter.textChanged.connect(self._apply_filters)
        filters_layout.addWidget(self.buyer_filter, 1, 2)

        self.items_filter = QLineEdit()
        self.items_filter.setPlaceholderText("Contains item text")
        self.items_filter.textChanged.connect(self._apply_filters)
        filters_layout.addWidget(self.items_filter, 1, 3)

        self.address_filter = QLineEdit()
        self.address_filter.setPlaceholderText("Contains address text")
        self.address_filter.textChanged.connect(self._apply_filters)
        filters_layout.addWidget(self.address_filter, 1, 4)

        self.repeat_only_filter = QCheckBox("Repeat Customers Only")
        self.repeat_only_filter.toggled.connect(self._apply_filters)
        filters_layout.addWidget(self.repeat_only_filter, 1, 5, alignment=Qt.AlignVCenter | Qt.AlignLeft)

        self.clear_filters_button = QPushButton("Clear Filters")
        self.clear_filters_button.clicked.connect(self._clear_filters)
        filters_layout.addWidget(self.clear_filters_button, 1, 6)

        filters_layout.setColumnStretch(0, 1)
        filters_layout.setColumnStretch(1, 1)
        filters_layout.setColumnStretch(2, 1)
        filters_layout.setColumnStretch(3, 1)
        filters_layout.setColumnStretch(4, 1)
        root_layout.addWidget(filters)

        self.shipping_hint = QLabel(
            "Tracking auto-checks by code (Delivered is final). Double-click Shipping to manually override."
        )
        self.shipping_hint.setObjectName("status")
        root_layout.addWidget(self.shipping_hint)

        cards = QWidget()
        cards_layout = QHBoxLayout(cards)
        cards_layout.setContentsMargins(0, 0, 0, 0)
        cards_layout.setSpacing(10)
        self.card_total_orders = StatCard("Total Orders")
        self.card_total_sales = StatCard("Gross Sales")
        self.card_pending = StatCard("Pending")
        self.card_old = StatCard("Old (Shipped)")
        cards_layout.addWidget(self.card_total_orders)
        cards_layout.addWidget(self.card_total_sales)
        cards_layout.addWidget(self.card_pending)
        cards_layout.addWidget(self.card_old)
        root_layout.addWidget(cards)

        self.tabs = QTabWidget()
        self.pending_table = self._build_table()
        self.old_table = self._build_table()
        self.all_table = self._build_table()
        self.etsy_table = self._build_table()
        self.tabs.addTab(self.pending_table, "Pending")
        self.tabs.addTab(self.old_table, "Old (Shipped)")
        self.tabs.addTab(self.all_table, "All Orders")
        self.tabs.addTab(self.etsy_table, "Etsy Orders")
        root_layout.addWidget(self.tabs, stretch=1)

        self.setCentralWidget(root)
        self._apply_styles()
        self._set_etsy_status()

        if self.username_edit.text().strip() and self.api_key_edit.text().strip():
            self.refresh_data()

    def _apply_styles(self) -> None:
        self.setStyleSheet(
            """
            QWidget {
                background-color: #0A111C;
                color: #EAF2FF;
                font-family: "Segoe UI";
                font-size: 13px;
            }
            QFrame#header {
                background: qlineargradient(x1:0, y1:0, x2:1, y2:0,
                    stop:0 #10243B, stop:1 #152C46);
                border-radius: 14px;
            }
            QLabel#title {
                font-size: 28px;
                font-weight: 700;
                color: #F2F7FF;
            }
            QLabel#subtitle {
                font-size: 13px;
                color: #A2C0E3;
            }
            QFrame#panel {
                background-color: #121D2D;
                border: 1px solid #223550;
                border-radius: 12px;
            }
            QLineEdit {
                background-color: #0F1725;
                border: 1px solid #2A3F5F;
                border-radius: 8px;
                padding: 8px 10px;
                color: #EAF2FF;
            }
            QLineEdit:focus {
                border: 1px solid #2680EB;
            }
            QPushButton {
                background-color: #2680EB;
                border: none;
                border-radius: 9px;
                color: #FFFFFF;
                font-weight: 600;
                padding: 9px 14px;
            }
            QPushButton:hover {
                background-color: #1E64B5;
            }
            QPushButton:disabled {
                background-color: #274A74;
                color: #C1D3E9;
            }
            QCheckBox {
                color: #A9C6E8;
            }
            QLabel#status {
                color: #8CA8CB;
                padding-left: 2px;
            }
            QFrame#statCard {
                background-color: #13253D;
                border: 1px solid #243E63;
                border-radius: 12px;
            }
            QLabel#statTitle {
                color: #9CC0E9;
                font-size: 12px;
                font-weight: 600;
            }
            QLabel#statValue {
                color: #EFF5FF;
                font-size: 22px;
                font-weight: 700;
            }
            QTabWidget::pane {
                border: 1px solid #223550;
                border-radius: 12px;
                background: #101B2B;
                top: -1px;
            }
            QTabBar::tab {
                background: #13253D;
                color: #A9C6E8;
                border-top-left-radius: 8px;
                border-top-right-radius: 8px;
                padding: 8px 14px;
                margin-right: 4px;
            }
            QTabBar::tab:selected {
                background: #2680EB;
                color: white;
            }
            QTableWidget {
                background-color: #101B2B;
                alternate-background-color: #132135;
                gridline-color: #263A57;
                color: #EAF2FF;
                border: none;
            }
            QHeaderView::section {
                background-color: #182A43;
                color: #A9C6E8;
                font-weight: 600;
                border: none;
                padding: 8px;
            }
            """
        )

    def _build_table(self) -> QTableWidget:
        table = QTableWidget()
        headers = [
            "Order #",
            "Date",
            "Items",
            "Total",
            "Deposited",
            "Buyer",
            "Address",
            "Country",
            "Shipping",
        ]
        table.setColumnCount(len(headers))
        table.setHorizontalHeaderLabels(headers)
        table.setAlternatingRowColors(True)
        table.setSelectionBehavior(QTableWidget.SelectItems)
        table.setSelectionMode(QTableWidget.SingleSelection)
        table.setEditTriggers(QTableWidget.NoEditTriggers)
        table.verticalHeader().setVisible(False)
        table.setWordWrap(True)
        table.setHorizontalScrollMode(QTableWidget.ScrollPerPixel)
        table.horizontalHeader().setStretchLastSection(False)
        table.horizontalHeader().setSectionResizeMode(QHeaderView.Interactive)
        table.setColumnWidth(0, 95)
        table.setColumnWidth(1, 165)
        table.setColumnWidth(2, 320)
        table.setColumnWidth(3, 105)
        table.setColumnWidth(4, 105)
        table.setColumnWidth(5, 170)
        table.setColumnWidth(6, 280)
        table.setColumnWidth(7, 130)
        table.setColumnWidth(8, 100)

        table.cellClicked.connect(
            lambda row, col, t=table: self._copy_cell_text_from_position(t, row, col)
        )
        table.cellDoubleClicked.connect(
            lambda row, col, t=table: self._toggle_shipping_from_cell(t, row, col)
        )
        copy_shortcut = QShortcut(QKeySequence.Copy, table)
        copy_shortcut.activated.connect(lambda t=table: self._copy_selected_cell_text(t))
        self.shortcuts.append(copy_shortcut)

        return table

    def _toggle_key_visibility(self, checked: bool) -> None:
        self.api_key_edit.setEchoMode(QLineEdit.Normal if checked else QLineEdit.Password)

    def _current_etsy_settings(self) -> dict[str, Any]:
        state = dict(self.etsy_settings)
        state["client_id"] = self.etsy_key_edit.text().strip()
        state["redirect_uri"] = self.etsy_redirect_edit.text().strip() or DEFAULT_REDIRECT_URI
        scopes = state.get("scopes")
        if not isinstance(scopes, list) or not scopes:
            state["scopes"] = list(DEFAULT_SCOPES)
        return state

    def _set_etsy_status(self, message: str | None = None, is_error: bool = False) -> None:
        if message is None:
            client_id = str(self.etsy_settings.get("client_id") or "").strip()
            token = str(self.etsy_settings.get("access_token") or "").strip()
            if client_id and token:
                message = "Etsy connected. Click Refresh Sales to sync Etsy orders."
            else:
                message = (
                    "Etsy not connected. Add app key + redirect URI, click Connect Etsy, "
                    "approve, paste callback URL, then Finish Etsy Connect."
                )
        self.etsy_status_label.setText(message)
        if is_error:
            self.etsy_status_label.setStyleSheet("color: #FF7A7A;")
        else:
            self.etsy_status_label.setStyleSheet("color: #8CA8CB;")

    def _start_etsy_connect(self) -> None:
        client_id = self.etsy_key_edit.text().strip()
        redirect_uri = self.etsy_redirect_edit.text().strip()
        if not client_id:
            self._set_etsy_status("Enter Etsy app keystring first.", is_error=True)
            return
        if not redirect_uri:
            self._set_etsy_status("Enter Etsy redirect URI first.", is_error=True)
            return

        verifier, challenge = generate_pkce_pair()
        state = secrets.token_urlsafe(24)
        scopes = list(self.etsy_settings.get("scopes") or DEFAULT_SCOPES)
        auth_url = build_authorize_url(
            client_id=client_id,
            redirect_uri=redirect_uri,
            state=state,
            code_challenge=challenge,
            scopes=scopes,
        )

        self.etsy_settings = self._current_etsy_settings()
        self.etsy_settings["pending_state"] = state
        self.etsy_settings["pending_verifier"] = verifier
        try:
            save_etsy_settings(self.etsy_settings)
        except OSError:
            pass

        opened = webbrowser.open(auth_url)
        if opened:
            self._set_etsy_status(
                "Browser opened. Approve access, copy full callback URL, paste it below, then click Finish Etsy Connect.",
                is_error=False,
            )
        else:
            self._set_etsy_status(
                "Could not auto-open browser. Paste this URL in your browser manually: "
                f"{auth_url}",
                is_error=False,
            )

    def _finish_etsy_connect(self) -> None:
        callback_url = self.etsy_callback_edit.text().strip()
        if not callback_url:
            self._set_etsy_status("Paste the full Etsy callback URL first.", is_error=True)
            return

        state = self._current_etsy_settings()
        pending_state = str(state.get("pending_state") or "").strip()
        pending_verifier = str(state.get("pending_verifier") or "").strip()
        if not pending_state or not pending_verifier:
            self._set_etsy_status(
                "Missing pending Etsy auth state. Click Connect Etsy again first.",
                is_error=True,
            )
            return

        try:
            code = extract_authorization_code(callback_url, pending_state)
            token_payload = exchange_code_for_token(
                client_id=str(state.get("client_id") or ""),
                redirect_uri=str(state.get("redirect_uri") or DEFAULT_REDIRECT_URI),
                code=code,
                code_verifier=pending_verifier,
            )
            state = merge_token_payload(state, token_payload)
            state["pending_state"] = ""
            state["pending_verifier"] = ""
            save_etsy_settings(state)
        except EtsyAuthError as exc:
            self._set_etsy_status(str(exc), is_error=True)
            return
        except OSError as exc:
            self._set_etsy_status(f"Failed to save Etsy credentials: {exc}", is_error=True)
            return

        self.etsy_settings = state
        self.etsy_callback_edit.clear()
        self._set_etsy_status("Etsy connected successfully.", is_error=False)

    def refresh_data(self) -> None:
        if self.worker_thread and self.worker_thread.isRunning():
            return

        username = self.username_edit.text().strip()
        api_key = self.api_key_edit.text().strip()
        if not username or not api_key:
            self._set_status("Enter username and API key first.", is_error=True)
            return

        self.refresh_button.setEnabled(False)
        self.refresh_button.setText("Loading...")
        self._set_status("Fetching sales data from Tindie...", is_error=False)

        self.worker_thread = QThread(self)
        self.etsy_settings = self._current_etsy_settings()
        try:
            save_etsy_settings(self.etsy_settings)
        except OSError:
            pass
        self.worker = FetchWorker(
            username,
            api_key,
            dict(self.tracking_status_cache),
            dict(self.etsy_settings),
        )
        self.worker.moveToThread(self.worker_thread)
        self.worker_thread.started.connect(self.worker.run)
        self.worker.finished.connect(self._on_fetch_complete)
        self.worker.error.connect(self._on_fetch_error)
        self.worker.finished.connect(self.worker_thread.quit)
        self.worker.error.connect(self.worker_thread.quit)
        self.worker_thread.finished.connect(self._cleanup_worker)
        self.worker_thread.start()

    def _cleanup_worker(self) -> None:
        if self.worker:
            self.worker.deleteLater()
        if self.worker_thread:
            self.worker_thread.deleteLater()
        self.worker = None
        self.worker_thread = None

    def _on_fetch_error(self, message: str) -> None:
        self.refresh_button.setEnabled(True)
        self.refresh_button.setText("Refresh Sales")
        self._set_status(message, is_error=True)

    def _on_fetch_complete(self, data: dict[str, Any]) -> None:
        all_orders: list[dict[str, Any]] = data["all_orders"]
        shipped_orders: list[dict[str, Any]] = data["shipped_orders"]
        pending_orders: list[dict[str, Any]] = data["pending_orders"]
        page_count = data["page_count"]
        total_hint = data["total_hint"]
        tracking_cache = data.get("tracking_cache")
        tracking_summary = data.get("tracking_summary", {})
        etsy_orders: list[dict[str, Any]] = data.get("etsy_orders", []) or []
        etsy_settings_updated = data.get("etsy_settings", {})
        etsy_summary = data.get("etsy_summary", {})

        if isinstance(tracking_cache, dict):
            self.tracking_status_cache = tracking_cache
            try:
                self._save_shipping_state()
            except OSError:
                pass

        all_total = self._sum_totals(all_orders)
        shipped_total = self._sum_totals(shipped_orders)
        pending_total = self._sum_totals(pending_orders)

        self.card_total_orders.set_value(str(len(all_orders)))
        self.card_total_sales.set_value(f"${all_total:,.2f}")
        self.card_pending.set_value(f"{len(pending_orders)} | ${pending_total:,.2f}")
        self.card_old.set_value(f"{len(shipped_orders)} | ${shipped_total:,.2f}")

        self.all_orders_cache = all_orders
        self.pending_orders_cache = pending_orders
        self.shipped_orders_cache = shipped_orders
        self.etsy_orders_cache = etsy_orders
        self.repeat_customer_counts = self._build_repeat_customer_counts(all_orders + etsy_orders)

        if isinstance(etsy_settings_updated, dict) and etsy_settings_updated:
            self.etsy_settings.update(etsy_settings_updated)
            try:
                save_etsy_settings(self.etsy_settings)
            except OSError:
                pass

        etsy_error = str(etsy_summary.get("error") or "").strip()
        if etsy_error:
            self._set_etsy_status(f"Etsy sync error: {etsy_error}", is_error=True)
        elif self.etsy_settings.get("access_token"):
            etsy_count = int(etsy_summary.get("orders", len(etsy_orders)) or len(etsy_orders))
            shop_count = int(etsy_summary.get("shops", 0) or 0)
            self._set_etsy_status(
                f"Etsy connected. Synced {etsy_count} order(s) from {shop_count} shop(s).",
                is_error=False,
            )
        else:
            self._set_etsy_status()

        text = f"Last refresh complete: {len(all_orders)} orders from {page_count} page(s)"
        if isinstance(total_hint, int):
            text += f" (API reported {total_hint})"
        checked_count = int(tracking_summary.get("checked", 0) or 0)
        delivered_new = int(tracking_summary.get("newly_delivered", 0) or 0)
        if checked_count:
            text += f" | Tracking checked: {checked_count} (new delivered: {delivered_new})"
        if etsy_orders:
            text += f" | Etsy orders: {len(etsy_orders)}"
        self.last_refresh_summary = text
        self._refresh_country_filter_options()
        self._apply_filters()
        self.refresh_button.setEnabled(True)
        self.refresh_button.setText("Refresh Sales")

        if self.remember_checkbox.isChecked():
            username = self.username_edit.text().strip()
            api_key = self.api_key_edit.text().strip()
            try:
                save_credentials(username, api_key)
            except OSError:
                pass

    def _set_status(self, text: str, is_error: bool) -> None:
        self.status_label.setText(text)
        if is_error:
            self.status_label.setStyleSheet("color: #FF7A7A;")
        else:
            self.status_label.setStyleSheet("color: #8CA8CB;")

    def _sum_totals(self, orders: list[dict[str, Any]]) -> float:
        return sum(value for value in (order_paid_total(order) for order in orders) if value is not None)

    def _normalize_identity(self, value: Any) -> str:
        return str(value or "").strip().lower()

    def _repeat_customer_key(self, order: dict[str, Any]) -> str:
        email = self._normalize_identity(order.get("email"))
        if email:
            return f"email:{email}"

        shipping_name = self._normalize_identity(order.get("shipping_name"))
        if shipping_name:
            return f"name:{shipping_name}"

        buyer_name = self._normalize_identity(pick_value(order, BUYER_FIELDS, default=""))
        if buyer_name and buyer_name != "n/a":
            return f"buyer:{buyer_name}"

        return ""

    def _build_repeat_customer_counts(self, orders: list[dict[str, Any]]) -> dict[str, int]:
        counts: dict[str, int] = {}
        for order in orders:
            key = self._repeat_customer_key(order)
            if not key:
                continue
            counts[key] = counts.get(key, 0) + 1
        return counts

    def _is_repeat_customer(self, order: dict[str, Any]) -> bool:
        key = self._repeat_customer_key(order)
        return bool(key and self.repeat_customer_counts.get(key, 0) > 1)

    def _load_shipping_state(self) -> tuple[dict[str, str], dict[str, dict[str, Any]]]:
        try:
            with open(SHIPPING_STATUS_FILE, "r", encoding="utf-8") as handle:
                payload = json.load(handle)
        except (FileNotFoundError, json.JSONDecodeError, OSError):
            return {}, {}
        if not isinstance(payload, dict):
            return {}, {}

        order_payload: dict[str, Any]
        tracking_payload: dict[str, Any]

        if "orders" in payload or "tracking_cache" in payload:
            order_payload = payload.get("orders", {})
            tracking_payload = payload.get("tracking_cache", {})
        else:
            # Backward compatibility for older payloads that stored only order overrides.
            order_payload = payload
            tracking_payload = {}

        order_overrides: dict[str, str] = {}
        if isinstance(order_payload, dict):
            for key, value in order_payload.items():
                if not isinstance(key, str) or not isinstance(value, str):
                    continue
                if value in ("delivered", "in_transit", "unknown"):
                    order_overrides[key] = value

        tracking_cache: dict[str, dict[str, Any]] = {}
        if isinstance(tracking_payload, dict):
            for key, value in tracking_payload.items():
                tracking_code = _normalize_tracking_code(key)
                if not tracking_code or not isinstance(value, dict):
                    continue
                status = str(value.get("status") or "").strip().lower()
                if status not in TRACKING_VALID_STATUSES:
                    continue
                checked_at = str(value.get("checked_at") or "").strip()
                final = bool(value.get("final")) or status == TRACKING_FINAL_STATUS
                tracking_cache[tracking_code] = {
                    "status": status,
                    "checked_at": checked_at,
                    "final": final,
                }

        return order_overrides, tracking_cache

    def _save_shipping_state(self) -> None:
        orders_clean: dict[str, str] = {}
        for key, value in self.shipping_status_overrides.items():
            if not isinstance(key, str) or not isinstance(value, str):
                continue
            if value in ("delivered", "in_transit", "unknown"):
                orders_clean[key] = value

        tracking_clean: dict[str, dict[str, Any]] = {}
        for key, value in self.tracking_status_cache.items():
            tracking_code = _normalize_tracking_code(key)
            if not tracking_code or not isinstance(value, dict):
                continue
            status = str(value.get("status") or "").strip().lower()
            if status not in TRACKING_VALID_STATUSES:
                continue
            checked_at = str(value.get("checked_at") or "").strip()
            tracking_clean[tracking_code] = {
                "status": status,
                "checked_at": checked_at,
                "final": status == TRACKING_FINAL_STATUS or bool(value.get("final")),
            }

        payload = {
            "version": 2,
            "orders": orders_clean,
            "tracking_cache": tracking_clean,
        }
        folder = os.path.dirname(SHIPPING_STATUS_FILE)
        if folder:
            os.makedirs(folder, exist_ok=True)
        with open(SHIPPING_STATUS_FILE, "w", encoding="utf-8") as handle:
            json.dump(payload, handle, ensure_ascii=True, indent=2)

    def _order_number(self, order: dict[str, Any]) -> str:
        return pick_value(order, ORDER_ID_FIELDS, default="")

    def _tracking_code(self, order: dict[str, Any]) -> str:
        return _normalize_tracking_code(order.get("tracking_code"))

    def _country_name(self, order: dict[str, Any]) -> str:
        country = str(order.get("shipping_country") or "").strip()
        return country or "Unknown"

    def _refresh_country_filter_options(self) -> None:
        selected = self.country_filter.currentText() or "All Countries"
        combined_orders = self.all_orders_cache + self.etsy_orders_cache
        countries = sorted({self._country_name(order) for order in combined_orders})
        self.country_filter.blockSignals(True)
        self.country_filter.clear()
        self.country_filter.addItem("All Countries")
        for country in countries:
            self.country_filter.addItem(country)
        index = self.country_filter.findText(selected)
        self.country_filter.setCurrentIndex(index if index >= 0 else 0)
        self.country_filter.blockSignals(False)

    def _clear_filters(self) -> None:
        self.country_filter.setCurrentIndex(0)
        self.shipping_filter.setCurrentIndex(0)
        self.buyer_filter.clear()
        self.items_filter.clear()
        self.address_filter.clear()
        self.repeat_only_filter.setChecked(False)
        self._apply_filters()

    def _shipping_status_label(self, order: dict[str, Any]) -> str:
        if shipped_text(order).lower() != "shipped":
            return "Not Shipped"

        order_number = self._order_number(order)
        override = str(self.shipping_status_overrides.get(order_number, "")).strip().lower()
        if override == "delivered":
            return "Delivered"
        if override == "in_transit":
            return "In Transit"
        if override == "unknown":
            return "Unknown"

        tracking_code = self._tracking_code(order)
        if tracking_code:
            cache = self.tracking_status_cache.get(tracking_code, {})
            status = str(cache.get("status") or "").strip().lower()
            if status == "delivered":
                return "Delivered"
            if status == "in_transit":
                return "In Transit"
            if status == "unknown":
                return "Unknown"

        return "Unknown"

    def _order_matches_filters(self, order: dict[str, Any]) -> bool:
        selected_country = self.country_filter.currentText().strip()
        if selected_country and selected_country != "All Countries":
            if self._country_name(order) != selected_country:
                return False

        selected_shipping = self.shipping_filter.currentText().strip()
        if selected_shipping and selected_shipping != "All Shipping":
            if self._shipping_status_label(order) != selected_shipping:
                return False

        buyer_query = self.buyer_filter.text().strip().lower()
        if buyer_query:
            if buyer_query not in pick_value(order, BUYER_FIELDS).lower():
                return False

        items_query = self.items_filter.text().strip().lower()
        if items_query:
            if items_query not in order_items_multiline(order).lower():
                return False

        address_query = self.address_filter.text().strip().lower()
        if address_query:
            if address_query not in order_address_multiline(order).lower():
                return False

        if self.repeat_only_filter.isChecked() and not self._is_repeat_customer(order):
            return False

        return True

    def _apply_filters(self) -> None:
        if not self.all_orders_cache and not self.etsy_orders_cache:
            return

        pending_filtered = [o for o in self.pending_orders_cache if self._order_matches_filters(o)]
        shipped_filtered = [o for o in self.shipped_orders_cache if self._order_matches_filters(o)]
        all_filtered = [o for o in self.all_orders_cache if self._order_matches_filters(o)]
        etsy_filtered = [o for o in self.etsy_orders_cache if self._order_matches_filters(o)]

        self._fill_table(self.pending_table, pending_filtered)
        self._fill_table(self.old_table, shipped_filtered)
        self._fill_table(self.all_table, all_filtered)
        self._fill_table(self.etsy_table, etsy_filtered)

        filtered_count = len(all_filtered) + len(etsy_filtered)
        total_count = len(self.all_orders_cache) + len(self.etsy_orders_cache)
        active_filters = 0
        if self.country_filter.currentText().strip() != "All Countries":
            active_filters += 1
        if self.shipping_filter.currentText().strip() != "All Shipping":
            active_filters += 1
        if self.buyer_filter.text().strip():
            active_filters += 1
        if self.items_filter.text().strip():
            active_filters += 1
        if self.address_filter.text().strip():
            active_filters += 1
        if self.repeat_only_filter.isChecked():
            active_filters += 1
        self._set_status(
            f"{self.last_refresh_summary} | Showing {filtered_count} of {total_count} orders | Active filters: {active_filters}",
            is_error=False,
        )

    def _fill_table(self, table: QTableWidget, orders: list[dict[str, Any]]) -> None:
        sorted_orders = sorted(orders, key=self._sort_key, reverse=True)
        table.setRowCount(len(sorted_orders))

        for row, order in enumerate(sorted_orders):
            order_id = pick_value(order, ORDER_ID_FIELDS)
            date_raw = pick_value(order, DATE_FIELDS)
            buyer = pick_value(order, BUYER_FIELDS)
            if self._is_repeat_customer(order):
                buyer = f"* {buyer}"
            items_text = order_items_multiline(order)
            address_text = order_address_multiline(order)
            paid_total = order_paid_total(order)
            paid_text = f"${paid_total:,.2f}" if paid_total is not None else "n/a"
            deposited_total = order_deposited_total(order)
            deposited_text = f"${deposited_total:,.2f}" if deposited_total is not None else "n/a"
            country = self._country_name(order)
            shipping_status = self._shipping_status_label(order)

            values = [
                order_id,
                self._pretty_date(date_raw),
                items_text,
                paid_text,
                deposited_text,
                buyer,
                address_text,
                country,
                shipping_status,
            ]

            for col, value in enumerate(values):
                item = QTableWidgetItem(str(value))
                item.setToolTip(str(value))
                if col in (0, 3, 4):
                    item.setTextAlignment(Qt.AlignRight | Qt.AlignTop)
                else:
                    item.setTextAlignment(Qt.AlignLeft | Qt.AlignTop)
                if col == 8:
                    if shipping_status == "Delivered":
                        item.setForeground(QBrush(QColor("#49D17D")))
                    elif shipping_status == "In Transit":
                        item.setForeground(QBrush(QColor("#F5C66A")))
                    else:
                        item.setForeground(QBrush(QColor("#9AA8BC")))
                table.setItem(row, col, item)

        table.resizeRowsToContents()

    def _find_order_by_number(self, order_number: str) -> dict[str, Any] | None:
        for order in self.all_orders_cache + self.etsy_orders_cache:
            if self._order_number(order) == order_number:
                return order
        return None

    def _toggle_shipping_from_cell(self, table: QTableWidget, row: int, col: int) -> None:
        if col != 8:
            return
        id_item = table.item(row, 0)
        if id_item is None:
            return
        order_number = id_item.text().strip()
        if not order_number:
            return

        order = self._find_order_by_number(order_number)
        if not order:
            return
        if shipped_text(order).lower() != "shipped":
            self._set_status("Order is not shipped yet.", is_error=False)
            return

        current = self._shipping_status_label(order)
        tracking_code = self._tracking_code(order)
        now_iso = datetime.now(timezone.utc).isoformat()

        if current == "Delivered":
            self.shipping_status_overrides[order_number] = "in_transit"
            next_state = "In Transit"
            if tracking_code:
                self.tracking_status_cache[tracking_code] = {
                    "status": "in_transit",
                    "checked_at": now_iso,
                    "final": False,
                }
        else:
            self.shipping_status_overrides[order_number] = "delivered"
            next_state = "Delivered"
            if tracking_code:
                self.tracking_status_cache[tracking_code] = {
                    "status": "delivered",
                    "checked_at": now_iso,
                    "final": True,
                }

        try:
            self._save_shipping_state()
        except OSError:
            pass

        self._apply_filters()
        self._set_status(f"Order #{order_number} marked as {next_state}.", is_error=False)

    def _copy_cell_text_from_position(self, table: QTableWidget, row: int, col: int) -> None:
        item = table.item(row, col)
        if not item:
            return
        text = item.text()
        QApplication.clipboard().setText(text)
        self._set_status("Copied selected cell to clipboard.", is_error=False)

    def _copy_selected_cell_text(self, table: QTableWidget) -> None:
        row = table.currentRow()
        col = table.currentColumn()
        if row < 0 or col < 0:
            return
        self._copy_cell_text_from_position(table, row, col)

    def _sort_key(self, order: dict[str, Any]) -> datetime:
        raw_date = pick_value(order, DATE_FIELDS, default="")
        parsed = self._parse_date(raw_date)
        return parsed or datetime.min

    def _parse_date(self, value: str) -> datetime | None:
        if not value or value == "n/a":
            return None
        normalized = value.strip().replace("Z", "+00:00")
        try:
            return datetime.fromisoformat(normalized)
        except ValueError:
            pass
        for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d"):
            try:
                return datetime.strptime(normalized, fmt)
            except ValueError:
                continue
        return None

    def _pretty_date(self, value: str) -> str:
        parsed = self._parse_date(value)
        if not parsed:
            return value if value and value != "n/a" else "n/a"
        return parsed.strftime("%Y-%m-%d %H:%M")


def main() -> int:
    app = QApplication(sys.argv)
    app.setApplicationDisplayName("Tindie Sales Dashboard")
    app.setFont(QFont("Segoe UI", 10))

    window = TindieSalesWindow()
    window.show()
    return app.exec()


if __name__ == "__main__":
    raise SystemExit(main())
