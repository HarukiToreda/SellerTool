from __future__ import annotations

import base64
import hashlib
import json
import os
import re
import secrets
from datetime import datetime, timedelta, timezone
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlparse, parse_qs
from urllib.request import Request, urlopen

ETSY_AUTH_URL = "https://www.etsy.com/oauth/connect"
ETSY_TOKEN_URL = "https://api.etsy.com/v3/public/oauth/token"
ETSY_API_BASE = "https://api.etsy.com/v3"
ETSY_SETTINGS_FILE = os.path.join(
    os.path.expanduser("~"),
    ".tindie_sales_dashboard",
    "etsy_credentials.json",
)
DEFAULT_REDIRECT_URI = "https://localhost/etsy-callback"
DEFAULT_SCOPES = ["transactions_r", "shops_r"]


class EtsyAuthError(RuntimeError):
    """Raised when Etsy OAuth flow fails."""


def _utc_now() -> datetime:
    return datetime.now(timezone.utc)


def _isoformat(value: datetime) -> str:
    return value.astimezone(timezone.utc).isoformat()


def _parse_iso(value: Any) -> datetime | None:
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


def _parse_amount(value: Any) -> float | None:
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, str):
        cleaned = value.replace(",", "").replace("$", "").strip()
        try:
            return float(cleaned)
        except ValueError:
            return None
    if isinstance(value, dict):
        amount = value.get("amount")
        divisor = value.get("divisor")
        if isinstance(amount, (int, float)):
            if isinstance(divisor, (int, float)) and divisor not in (0, 0.0):
                return float(amount) / float(divisor)
            return float(amount)
        for key in ("value", "raw", "currency_formatted_short", "currency_formatted_long"):
            parsed = _parse_amount(value.get(key))
            if parsed is not None:
                return parsed
    return None


def _api_request(
    method: str,
    url: str,
    headers: dict[str, str],
    body: bytes | None = None,
    timeout: int = 30,
) -> Any:
    request = Request(url, data=body, headers=headers, method=method)
    try:
        with urlopen(request, timeout=timeout) as response:
            text = response.read().decode("utf-8", errors="replace")
    except HTTPError as exc:
        payload = exc.read().decode("utf-8", errors="replace") if exc.fp else ""
        raise EtsyAuthError(f"Etsy HTTP {exc.code}: {payload[:300]}") from exc
    except URLError as exc:
        raise EtsyAuthError(f"Etsy network error: {exc.reason}") from exc

    try:
        return json.loads(text)
    except json.JSONDecodeError as exc:
        raise EtsyAuthError(f"Etsy returned non-JSON response: {text[:300]}") from exc


def load_etsy_settings() -> dict[str, Any]:
    try:
        with open(ETSY_SETTINGS_FILE, "r", encoding="utf-8") as handle:
            payload = json.load(handle)
    except (FileNotFoundError, OSError, json.JSONDecodeError):
        payload = {}

    if not isinstance(payload, dict):
        payload = {}

    settings: dict[str, Any] = {
        "client_id": str(payload.get("client_id") or "").strip(),
        "redirect_uri": str(payload.get("redirect_uri") or DEFAULT_REDIRECT_URI).strip() or DEFAULT_REDIRECT_URI,
        "scopes": payload.get("scopes") if isinstance(payload.get("scopes"), list) else list(DEFAULT_SCOPES),
        "access_token": str(payload.get("access_token") or "").strip(),
        "refresh_token": str(payload.get("refresh_token") or "").strip(),
        "token_type": str(payload.get("token_type") or "Bearer").strip() or "Bearer",
        "expires_at": str(payload.get("expires_at") or "").strip(),
        "user_id": str(payload.get("user_id") or "").strip(),
        "pending_state": str(payload.get("pending_state") or "").strip(),
        "pending_verifier": str(payload.get("pending_verifier") or "").strip(),
    }

    scopes = [str(scope).strip() for scope in settings["scopes"] if str(scope).strip()]
    settings["scopes"] = scopes or list(DEFAULT_SCOPES)
    return settings


def save_etsy_settings(settings: dict[str, Any]) -> None:
    folder = os.path.dirname(ETSY_SETTINGS_FILE)
    if folder:
        os.makedirs(folder, exist_ok=True)

    payload = {
        "client_id": str(settings.get("client_id") or "").strip(),
        "redirect_uri": str(settings.get("redirect_uri") or DEFAULT_REDIRECT_URI).strip() or DEFAULT_REDIRECT_URI,
        "scopes": [str(scope).strip() for scope in (settings.get("scopes") or list(DEFAULT_SCOPES)) if str(scope).strip()],
        "access_token": str(settings.get("access_token") or "").strip(),
        "refresh_token": str(settings.get("refresh_token") or "").strip(),
        "token_type": str(settings.get("token_type") or "Bearer").strip() or "Bearer",
        "expires_at": str(settings.get("expires_at") or "").strip(),
        "user_id": str(settings.get("user_id") or "").strip(),
        "pending_state": str(settings.get("pending_state") or "").strip(),
        "pending_verifier": str(settings.get("pending_verifier") or "").strip(),
    }

    if not payload["scopes"]:
        payload["scopes"] = list(DEFAULT_SCOPES)

    with open(ETSY_SETTINGS_FILE, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=True, indent=2)


def generate_pkce_pair() -> tuple[str, str]:
    verifier = secrets.token_urlsafe(64)
    verifier = re.sub(r"[^A-Za-z0-9\-._~]", "", verifier)
    if len(verifier) < 43:
        verifier = f"{verifier}{'A' * (43 - len(verifier))}"
    verifier = verifier[:128]

    digest = hashlib.sha256(verifier.encode("utf-8")).digest()
    challenge = base64.urlsafe_b64encode(digest).decode("ascii").rstrip("=")
    return verifier, challenge


def build_authorize_url(
    client_id: str,
    redirect_uri: str,
    state: str,
    code_challenge: str,
    scopes: list[str] | None = None,
) -> str:
    scope_text = " ".join(scopes or DEFAULT_SCOPES)
    query = urlencode(
        {
            "response_type": "code",
            "client_id": client_id,
            "redirect_uri": redirect_uri,
            "scope": scope_text,
            "state": state,
            "code_challenge": code_challenge,
            "code_challenge_method": "S256",
        }
    )
    return f"{ETSY_AUTH_URL}?{query}"


def extract_authorization_code(callback_url: str, expected_state: str) -> str:
    parsed = urlparse(callback_url)
    query = parse_qs(parsed.query)
    error = (query.get("error") or [""])[0]
    if error:
        description = (query.get("error_description") or [""])[0]
        raise EtsyAuthError(f"Etsy authorization failed: {error} {description}".strip())

    returned_state = (query.get("state") or [""])[0]
    if expected_state and returned_state != expected_state:
        raise EtsyAuthError("Etsy callback state did not match. Please retry connect.")

    code = (query.get("code") or [""])[0]
    if not code:
        raise EtsyAuthError("Callback URL did not include an authorization code.")
    return code


def _token_request(form: dict[str, str]) -> dict[str, Any]:
    body = urlencode(form).encode("utf-8")
    payload = _api_request(
        "POST",
        ETSY_TOKEN_URL,
        headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json",
        },
        body=body,
    )
    if not isinstance(payload, dict):
        raise EtsyAuthError("Invalid token response from Etsy.")
    if payload.get("error"):
        description = str(payload.get("error_description") or "")
        raise EtsyAuthError(f"Etsy token error: {payload.get('error')} {description}".strip())
    return payload


def exchange_code_for_token(
    client_id: str,
    redirect_uri: str,
    code: str,
    code_verifier: str,
) -> dict[str, Any]:
    return _token_request(
        {
            "grant_type": "authorization_code",
            "client_id": client_id,
            "redirect_uri": redirect_uri,
            "code": code,
            "code_verifier": code_verifier,
        }
    )


def refresh_access_token(client_id: str, refresh_token: str) -> dict[str, Any]:
    return _token_request(
        {
            "grant_type": "refresh_token",
            "client_id": client_id,
            "refresh_token": refresh_token,
        }
    )


def merge_token_payload(settings: dict[str, Any], token_payload: dict[str, Any]) -> dict[str, Any]:
    updated = dict(settings)
    access_token = str(token_payload.get("access_token") or "").strip()
    if not access_token:
        raise EtsyAuthError("Token response missing access_token.")

    updated["access_token"] = access_token
    refresh_token = str(token_payload.get("refresh_token") or "").strip()
    if refresh_token:
        updated["refresh_token"] = refresh_token

    updated["token_type"] = str(token_payload.get("token_type") or "Bearer").strip() or "Bearer"

    expires_in = token_payload.get("expires_in")
    if isinstance(expires_in, (int, float)):
        expires_at = _utc_now() + timedelta(seconds=max(0, int(expires_in) - 30))
        updated["expires_at"] = _isoformat(expires_at)

    user_id = str(token_payload.get("user_id") or "").strip()
    if not user_id and "." in access_token:
        prefix = access_token.split(".", 1)[0].strip()
        if prefix.isdigit():
            user_id = prefix
    if user_id:
        updated["user_id"] = user_id

    return updated


def ensure_valid_access_token(settings: dict[str, Any]) -> tuple[dict[str, Any], bool]:
    updated = dict(settings)
    access_token = str(updated.get("access_token") or "").strip()
    if not access_token:
        raise EtsyAuthError("Etsy access token missing. Connect Etsy first.")

    expires_at = _parse_iso(updated.get("expires_at"))
    should_refresh = expires_at is not None and _utc_now() >= expires_at

    if should_refresh:
        refresh_token = str(updated.get("refresh_token") or "").strip()
        client_id = str(updated.get("client_id") or "").strip()
        if not refresh_token or not client_id:
            raise EtsyAuthError("Etsy token expired and cannot be refreshed.")
        token_payload = refresh_access_token(client_id=client_id, refresh_token=refresh_token)
        updated = merge_token_payload(updated, token_payload)
        return updated, True

    return updated, False


def _etsy_get(path: str, client_id: str, access_token: str, params: dict[str, Any] | None = None) -> Any:
    query = f"?{urlencode(params or {})}" if params else ""
    return _api_request(
        "GET",
        f"{ETSY_API_BASE}{path}{query}",
        headers={
            "Accept": "application/json",
            "x-api-key": client_id,
            "Authorization": f"Bearer {access_token}",
        },
    )


def _extract_results(payload: Any) -> list[dict[str, Any]]:
    if isinstance(payload, list):
        return [row for row in payload if isinstance(row, dict)]
    if isinstance(payload, dict):
        for key in ("results", "data", "shops", "receipts"):
            value = payload.get(key)
            if isinstance(value, list):
                return [row for row in value if isinstance(row, dict)]
    return []


def list_user_shops(client_id: str, access_token: str, user_id: str) -> list[dict[str, Any]]:
    payload = _etsy_get(
        f"/application/users/{user_id}/shops",
        client_id=client_id,
        access_token=access_token,
        params={"limit": 100},
    )
    return _extract_results(payload)


def list_shop_receipts(
    client_id: str,
    access_token: str,
    shop_id: int,
    limit: int = 100,
) -> list[dict[str, Any]]:
    page_size = min(max(limit, 1), 100)
    all_receipts: list[dict[str, Any]] = []
    offset = 0

    while len(all_receipts) < limit:
        payload = _etsy_get(
            f"/application/shops/{shop_id}/receipts",
            client_id=client_id,
            access_token=access_token,
            params={"limit": page_size, "offset": offset},
        )
        rows = _extract_results(payload)
        if not rows:
            break
        all_receipts.extend(rows)
        if len(rows) < page_size:
            break
        offset += page_size

    return all_receipts[:limit]


def _parse_timestamp(value: Any) -> str:
    if isinstance(value, (int, float)):
        dt = datetime.fromtimestamp(float(value), tz=timezone.utc)
        return dt.isoformat()
    text = str(value or "").strip()
    if not text:
        return ""
    parsed = _parse_iso(text)
    return _isoformat(parsed) if parsed else text


def _extract_receipt_items(receipt: dict[str, Any]) -> list[dict[str, Any]]:
    transactions = receipt.get("transactions")
    items: list[dict[str, Any]] = []
    if isinstance(transactions, list):
        for tx in transactions:
            if not isinstance(tx, dict):
                continue
            title = (
                tx.get("title")
                or tx.get("listing_title")
                or tx.get("product")
                or tx.get("name")
                or "Item"
            )
            quantity = tx.get("quantity")
            if not isinstance(quantity, (int, float)):
                quantity = 1
            item: dict[str, Any] = {"product": str(title), "quantity": int(quantity)}
            variations = tx.get("variations")
            if isinstance(variations, list) and variations:
                labels: list[str] = []
                for row in variations:
                    if not isinstance(row, dict):
                        continue
                    prop = str(row.get("property_name") or row.get("name") or "").strip()
                    val = str(row.get("value") or row.get("formatted_value") or "").strip()
                    if prop and val:
                        labels.append(f"{prop}: {val}")
                    elif val:
                        labels.append(val)
                if labels:
                    item["options"] = " | ".join(labels)
            items.append(item)

    if not items:
        title = str(receipt.get("name") or receipt.get("title") or "Etsy Order").strip()
        items = [{"product": title, "quantity": 1}]

    return items


def _extract_address(receipt: dict[str, Any]) -> dict[str, str]:
    address_candidates = [
        receipt.get("shipping_address"),
        receipt.get("address"),
        receipt.get("formatted_address"),
    ]
    address: dict[str, Any] = {}
    for candidate in address_candidates:
        if isinstance(candidate, dict):
            address = candidate
            break

    line1 = str(
        address.get("first_line")
        or address.get("line1")
        or address.get("address1")
        or receipt.get("first_line")
        or receipt.get("shipping_street")
        or ""
    ).strip()
    line2 = str(
        address.get("second_line")
        or address.get("line2")
        or address.get("address2")
        or receipt.get("second_line")
        or ""
    ).strip()
    city = str(address.get("city") or receipt.get("shipping_city") or "").strip()
    state = str(address.get("state") or address.get("region") or receipt.get("shipping_state") or "").strip()
    postcode = str(address.get("zip") or address.get("postal_code") or receipt.get("shipping_postcode") or "").strip()
    country = str(
        address.get("country_name")
        or address.get("country")
        or receipt.get("shipping_country")
        or ""
    ).strip()

    street = "\n".join([line for line in (line1, line2) if line])
    return {
        "shipping_street": street,
        "shipping_city": city,
        "shipping_state": state,
        "shipping_postcode": postcode,
        "shipping_country": country,
    }


def _extract_tracking(receipt: dict[str, Any]) -> str:
    shipments = receipt.get("shipments")
    if isinstance(shipments, list):
        for shipment in shipments:
            if not isinstance(shipment, dict):
                continue
            code = str(shipment.get("tracking_code") or shipment.get("tracking_number") or "").strip()
            if code:
                return code
    return str(receipt.get("tracking_code") or "").strip()


def receipt_to_order(receipt: dict[str, Any]) -> dict[str, Any]:
    receipt_id = (
        receipt.get("receipt_id")
        or receipt.get("id")
        or receipt.get("number")
        or receipt.get("order_id")
        or ""
    )
    order_number = f"Etsy-{receipt_id}" if receipt_id else "Etsy"

    created_raw = (
        receipt.get("create_timestamp")
        or receipt.get("created_timestamp")
        or receipt.get("created")
        or receipt.get("create_date")
        or ""
    )

    buyer_name = str(
        receipt.get("name")
        or receipt.get("buyer_name")
        or receipt.get("shipping_name")
        or receipt.get("fullname")
        or ""
    ).strip()

    total = None
    for key in ("grandtotal", "total_price", "total", "amount"):
        total = _parse_amount(receipt.get(key))
        if total is not None:
            break

    seller_total = None
    for key in ("seller_total_price", "net", "net_total", "total_seller"):
        seller_total = _parse_amount(receipt.get(key))
        if seller_total is not None:
            break
    if seller_total is None:
        seller_total = total

    address = _extract_address(receipt)
    tracking_code = _extract_tracking(receipt)
    was_shipped = bool(receipt.get("was_shipped"))
    if not was_shipped and tracking_code:
        was_shipped = True

    return {
        "number": order_number,
        "date": _parse_timestamp(created_raw),
        "shipping_name": buyer_name,
        "buyer_username": str(receipt.get("buyer_user_login") or receipt.get("buyer_username") or "").strip(),
        "email": str(receipt.get("buyer_email") or receipt.get("email") or "").strip(),
        "items": _extract_receipt_items(receipt),
        "total": total,
        "total_seller": seller_total,
        "shipping_street": address["shipping_street"],
        "shipping_city": address["shipping_city"],
        "shipping_state": address["shipping_state"],
        "shipping_postcode": address["shipping_postcode"],
        "shipping_country": address["shipping_country"],
        "shipped": was_shipped,
        "tracking_code": tracking_code,
        "source": "etsy",
    }


def fetch_recent_etsy_orders(
    settings: dict[str, Any],
    max_orders: int = 150,
) -> tuple[list[dict[str, Any]], dict[str, Any], dict[str, Any]]:
    state = dict(settings)
    client_id = str(state.get("client_id") or "").strip()
    if not client_id:
        raise EtsyAuthError("Missing Etsy client_id / app keystring.")

    state, refreshed = ensure_valid_access_token(state)
    access_token = str(state.get("access_token") or "").strip()
    user_id = str(state.get("user_id") or "").strip()

    if not user_id and "." in access_token:
        prefix = access_token.split(".", 1)[0]
        if prefix.isdigit():
            user_id = prefix
            state["user_id"] = user_id

    if not user_id:
        raise EtsyAuthError("Could not determine Etsy user ID from token.")

    shops = list_user_shops(client_id=client_id, access_token=access_token, user_id=user_id)
    if not shops:
        raise EtsyAuthError("No Etsy shops found for authorized account.")

    shop_ids: list[int] = []
    for shop in shops:
        raw = shop.get("shop_id") or shop.get("shopid") or shop.get("id")
        if isinstance(raw, (int, float)):
            shop_ids.append(int(raw))
        elif isinstance(raw, str) and raw.isdigit():
            shop_ids.append(int(raw))

    if not shop_ids:
        raise EtsyAuthError("Etsy shop ID not found in API response.")

    receipts_per_shop = max(20, max_orders // max(1, len(shop_ids)))
    all_orders: list[dict[str, Any]] = []
    for shop_id in shop_ids:
        receipts = list_shop_receipts(
            client_id=client_id,
            access_token=access_token,
            shop_id=shop_id,
            limit=receipts_per_shop,
        )
        for receipt in receipts:
            all_orders.append(receipt_to_order(receipt))

    all_orders = all_orders[:max_orders]
    summary = {
        "shops": len(shop_ids),
        "orders": len(all_orders),
        "token_refreshed": refreshed,
    }
    return all_orders, state, summary
