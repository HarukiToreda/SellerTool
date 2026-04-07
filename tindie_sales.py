#!/usr/bin/env python3
"""
Simple CLI to fetch and display sales from the Tindie Orders API.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from getpass import getpass
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

API_BASE_URL = "https://www.tindie.com/api/v1/order/"
CREDENTIALS_DIR = os.path.join(os.path.expanduser("~"), ".tindie_sales_dashboard")
CREDENTIALS_FILE = os.path.join(CREDENTIALS_DIR, "credentials.json")
TOTAL_FIELDS = [
    "total",
    "total_price",
    "total_cost",
    "order_total",
    "amount",
    "grand_total",
    "price_total",
    "value",
]
DEPOSIT_FIELDS = [
    "total_seller",
    "seller_total",
    "net_total",
    "total_net",
    "net",
]
ORDER_ID_FIELDS = ["id", "order_id", "number"]
BUYER_FIELDS = ["shipping_name", "buyer_username", "username", "buyer"]
DATE_FIELDS = ["date", "date_created", "created", "created_on", "order_date"]
SHIPPED_FIELDS = ["shipped", "is_shipped"]


def _clean_inline_text(value: Any) -> str:
    text = str(value or "")
    text = text.replace("\r\n", ", ").replace("\n", ", ").replace("\r", ", ")
    text = re.sub(r"\s+", " ", text).strip(" ,")
    return text


def _clean_line_text(value: Any) -> str:
    text = str(value or "")
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip(" ,")


def _split_street_lines(street: str) -> list[str]:
    if not street:
        return []

    raw_lines = [line.strip(" ,") for line in street.split("\n") if line.strip(" ,")]
    if not raw_lines:
        return []

    if len(raw_lines) == 1 and "," in raw_lines[0]:
        comma_parts = [part.strip(" ,") for part in raw_lines[0].split(",") if part.strip(" ,")]
        if len(comma_parts) >= 2:
            return [comma_parts[0], ", ".join(comma_parts[1:])]

    if len(raw_lines) == 1:
        split_parts = re.split(
            r"\s+(?=(?:apt|apartment|unit|suite|ste|floor|fl|room|rm|#)\b)",
            raw_lines[0],
            maxsplit=1,
            flags=re.IGNORECASE,
        )
        if len(split_parts) == 2 and split_parts[1]:
            return [split_parts[0].strip(" ,"), split_parts[1].strip(" ,")]

    return raw_lines


def load_saved_credentials() -> tuple[str, str]:
    try:
        with open(CREDENTIALS_FILE, "r", encoding="utf-8") as handle:
            payload = json.load(handle)
    except (FileNotFoundError, json.JSONDecodeError, OSError):
        return "", ""

    if not isinstance(payload, dict):
        return "", ""

    username = str(payload.get("username") or "").strip()
    api_key = str(payload.get("api_key") or "").strip()
    return username, api_key


def save_credentials(username: str, api_key: str) -> None:
    os.makedirs(CREDENTIALS_DIR, exist_ok=True)
    payload = {"username": username.strip(), "api_key": api_key.strip()}
    with open(CREDENTIALS_FILE, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=True, indent=2)

    # Best effort permission tightening for Unix-like systems.
    if os.name != "nt":
        try:
            os.chmod(CREDENTIALS_FILE, 0o600)
        except OSError:
            pass


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Show your Tindie sales summary.")
    parser.add_argument("--username", help="Tindie username")
    parser.add_argument("--api-key", help="Tindie API key")
    parser.add_argument(
        "--limit",
        type=int,
        default=50,
        help="Orders per page (max 50 according to Tindie docs). Default: 50",
    )
    parser.add_argument(
        "--max-pages",
        type=int,
        default=20,
        help="Safety cap for number of pages to fetch. Default: 20",
    )
    parser.add_argument(
        "--shipped",
        choices=["all", "shipped", "unshipped"],
        default="all",
        help="Filter by shipping status",
    )
    parser.add_argument(
        "--show",
        type=int,
        default=10,
        help="How many recent orders to print. Default: 10",
    )
    return parser.parse_args()


def as_float(value: Any) -> float | None:
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, str):
        cleaned = value.replace(",", "").replace("$", "").strip()
        match = re.search(r"-?\d+(?:\.\d+)?", cleaned)
        if match:
            try:
                return float(match.group(0))
            except ValueError:
                return None
    return None


def extract_orders(payload: Any) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    if not isinstance(payload, dict):
        return [], {}

    for key in ("orders", "objects", "results", "data"):
        value = payload.get(key)
        if isinstance(value, list):
            return [o for o in value if isinstance(o, dict)], payload.get("meta", {})

    return [], payload.get("meta", {})


def pick_value(order: dict[str, Any], keys: list[str], default: str = "n/a") -> str:
    for key in keys:
        value = order.get(key)
        if value is None:
            continue
        if isinstance(value, dict):
            return value.get("username") or value.get("name") or default
        if value != "":
            return str(value)
    return default


def order_total(order: dict[str, Any]) -> float | None:
    return order_paid_total(order)


def order_paid_total(order: dict[str, Any]) -> float | None:
    for key in TOTAL_FIELDS:
        amount = as_float(order.get(key))
        if amount is not None:
            return amount
    return None


def order_deposited_total(order: dict[str, Any]) -> float | None:
    for key in DEPOSIT_FIELDS:
        amount = as_float(order.get(key))
        if amount is not None:
            return amount

    paid = order_paid_total(order)
    if paid is None:
        return None

    tindie_fee = as_float(order.get("total_tindiefee")) or 0.0
    cc_fee = as_float(order.get("total_ccfee")) or 0.0
    estimated = paid - tindie_fee - cc_fee
    return estimated


def shipped_text(order: dict[str, Any]) -> str:
    for key in SHIPPED_FIELDS:
        if key in order:
            return "shipped" if bool(order.get(key)) else "unshipped"
    if order.get("shipping_date"):
        return "shipped"
    return "unknown"


def order_items_text(order: dict[str, Any]) -> str:
    return order_items_text_with_mode(order, multiline=False)


def order_items_text_with_mode(order: dict[str, Any], multiline: bool) -> str:
    items = order.get("items")
    lines: list[str] = []
    if isinstance(items, list):
        for item in items:
            if not isinstance(item, dict):
                continue
            product = _clean_inline_text(item.get("product") or "Item")
            quantity_raw = item.get("quantity")
            quantity = int(quantity_raw) if isinstance(quantity_raw, (int, float)) else 1
            options = _clean_inline_text(item.get("options") or "")
            line = f"{quantity}x {product}" if quantity > 1 else product
            if options:
                line = f"{line} {options}"
            lines.append(line)
    elif isinstance(items, str) and items.strip():
        lines = [_clean_line_text(items)]

    if not lines:
        return "n/a"

    return "\n".join(lines) if multiline else "; ".join(lines)


def order_items_multiline(order: dict[str, Any]) -> str:
    return order_items_text_with_mode(order, multiline=True)


def order_address_text(order: dict[str, Any]) -> str:
    return order_address_text_with_mode(order, multiline=False)


def order_address_text_with_mode(order: dict[str, Any], multiline: bool) -> str:
    street_raw = _clean_line_text(order.get("shipping_street") or "")
    city = _clean_inline_text(order.get("shipping_city") or "")
    state = _clean_inline_text(order.get("shipping_state") or "")
    postcode = _clean_inline_text(order.get("shipping_postcode") or "")
    country = _clean_inline_text(order.get("shipping_country") or "")

    street_lines = _split_street_lines(street_raw)
    state_zip = " ".join(part for part in [state, postcode] if part).strip()

    lines: list[str] = []
    if street_lines:
        lines.extend(street_lines[:2])
    if city:
        lines.append(city)
    if state_zip:
        lines.append(state_zip)
    if country:
        lines.append(country)

    if not lines:
        return "n/a"

    return "\n".join(lines) if multiline else ", ".join(lines)


def order_address_multiline(order: dict[str, Any]) -> str:
    return order_address_text_with_mode(order, multiline=True)


def fetch_page(
    username: str,
    api_key: str,
    limit: int,
    offset: int,
    shipped: str | None,
) -> dict[str, Any]:
    params: dict[str, Any] = {
        "format": "json",
        "limit": str(limit),
        "offset": str(offset),
    }
    if shipped is not None:
        params["shipped"] = shipped

    request = Request(
        f"{API_BASE_URL}?{urlencode(params)}",
        headers={
            "Authorization": f"ApiKey {username}:{api_key}",
            "Accept": "application/json",
            "User-Agent": "tindie-sales-cli/1.0",
        },
    )

    with urlopen(request, timeout=30) as response:
        body = response.read().decode("utf-8", errors="replace")

    try:
        payload = json.loads(body)
    except json.JSONDecodeError as exc:
        snippet = body[:250].replace("\n", " ")
        raise RuntimeError(
            f"Tindie returned non-JSON output. First 250 chars: {snippet!r}"
        ) from exc

    if isinstance(payload, dict) and payload.get("error_message"):
        raise RuntimeError(str(payload["error_message"]))

    return payload


def fetch_all_orders(
    username: str,
    api_key: str,
    limit: int = 50,
    max_pages: int = 20,
    shipped: str | None = None,
) -> tuple[list[dict[str, Any]], int, int | None]:
    all_orders: list[dict[str, Any]] = []
    page_count = 0
    offset = 0
    total_count_hint: int | None = None

    while page_count < max_pages:
        payload = fetch_page(username, api_key, limit, offset, shipped)
        page_orders, meta = extract_orders(payload)
        all_orders.extend(page_orders)
        page_count += 1

        total_count_value = meta.get("total_count")
        if isinstance(total_count_value, int):
            total_count_hint = total_count_value

        if len(page_orders) < limit:
            break

        offset += limit

        if total_count_hint is not None and offset >= total_count_hint:
            break

    return all_orders, page_count, total_count_hint


def resolve_credentials(args: argparse.Namespace) -> tuple[str, str]:
    saved_username, saved_api_key = load_saved_credentials()

    username = args.username or os.getenv("TINDIE_USERNAME", "") or saved_username
    api_key = args.api_key or os.getenv("TINDIE_API_KEY", "") or saved_api_key

    if not username:
        username = input("Tindie username: ").strip()
    if not api_key:
        api_key = getpass("Tindie API key: ").strip()

    if not username or not api_key:
        raise RuntimeError("Both username and API key are required.")

    return username, api_key


def main() -> int:
    args = parse_args()

    try:
        username, api_key = resolve_credentials(args)
    except RuntimeError as exc:
        print(f"Error: {exc}")
        return 1

    shipped = None
    if args.shipped == "shipped":
        shipped = "true"
    if args.shipped == "unshipped":
        shipped = "false"

    try:
        all_orders, page_count, total_count_hint = fetch_all_orders(
            username=username,
            api_key=api_key,
            limit=args.limit,
            max_pages=args.max_pages,
            shipped=shipped,
        )
    except HTTPError as exc:
        print(f"HTTP error from Tindie API: {exc.code} {exc.reason}")
        return 1
    except URLError as exc:
        print(f"Network error reaching Tindie API: {exc.reason}")
        return 1
    except RuntimeError as exc:
        print(f"API error: {exc}")
        return 1

    try:
        save_credentials(username, api_key)
    except OSError:
        pass

    paid_values = [value for value in (order_paid_total(o) for o in all_orders) if value is not None]
    deposited_values = [value for value in (order_deposited_total(o) for o in all_orders) if value is not None]
    paid_total = sum(paid_values)
    deposited_total = sum(deposited_values)
    missing_paid_count = len(all_orders) - len(paid_values)
    missing_deposit_count = len(all_orders) - len(deposited_values)

    print("")
    print("Tindie Sales Summary")
    print("====================")
    print(f"Fetched orders: {len(all_orders)} across {page_count} page(s)")
    if total_count_hint is not None:
        print(f"Reported total orders in account/filter: {total_count_hint}")
    print(f"Total paid by customers: {paid_total:.2f}")
    print(f"Total deposited after fees: {deposited_total:.2f}")
    if missing_paid_count:
        print(f"Orders without a recognized paid total field: {missing_paid_count}")
    if missing_deposit_count:
        print(f"Orders without a recognized deposited field: {missing_deposit_count}")

    print("")
    print(f"Most recent {min(args.show, len(all_orders))} order(s):")
    for order in all_orders[: args.show]:
        order_id = pick_value(order, ORDER_ID_FIELDS)
        buyer = pick_value(order, BUYER_FIELDS)
        order_date = pick_value(order, DATE_FIELDS)
        paid = order_paid_total(order)
        paid_text = f"{paid:.2f}" if paid is not None else "n/a"
        deposited = order_deposited_total(order)
        deposited_text = f"{deposited:.2f}" if deposited is not None else "n/a"
        shipping_state = shipped_text(order)
        items_text = order_items_multiline(order)
        address_text = order_address_multiline(order)
        print(
            f"- #{order_id} | {order_date} | {buyer} | paid={paid_text} | deposited={deposited_text} | {shipping_state}"
        )
        print("  items:")
        for line in items_text.splitlines() or ["n/a"]:
            print(f"    - {line}")
        print("  ship to:")
        for line in address_text.splitlines() or ["n/a"]:
            print(f"    {line}")

    if not all_orders:
        print("No orders returned for this account/filter.")

    return 0


if __name__ == "__main__":
    sys.exit(main())
