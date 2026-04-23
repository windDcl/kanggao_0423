#!/usr/bin/env bash
set -euo pipefail

WEB_BASE_URL="${WEB_BASE_URL:-http://127.0.0.1:3000}"
API_BASE_URL="${API_BASE_URL:-http://127.0.0.1:8000/api}"
ADMIN_EMAIL="${ADMIN_EMAIL:-admin@kanggao.local}"
ADMIN_PASSWORD="${ADMIN_PASSWORD:-ChangeMe123!}"

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT

check_status() {
  local name="$1"
  local url="$2"
  local expected="${3:-200}"
  local status
  status="$(curl -sS -o "$tmp_dir/${name}.out" -w "%{http_code}" "$url")"
  if [ "$status" != "$expected" ]; then
    echo "FAIL $name: expected $expected, got $status"
    cat "$tmp_dir/${name}.out"
    exit 1
  fi
  echo "OK   $name $status"
}

check_status "api-health" "$API_BASE_URL/health"
check_status "home" "$WEB_BASE_URL/"
check_status "team" "$WEB_BASE_URL/team"
check_status "insights" "$WEB_BASE_URL/insights"
check_status "research" "$WEB_BASE_URL/research"
check_status "careers" "$WEB_BASE_URL/careers"
check_status "admin-login" "$WEB_BASE_URL/admin/login"

login_payload="$(printf '{"email":"%s","password":"%s"}' "$ADMIN_EMAIL" "$ADMIN_PASSWORD")"
token="$(
  curl -sS "$API_BASE_URL/auth/login" \
    -H "Content-Type: application/json" \
    -d "$login_payload" |
    python3 -c "import json,sys; print(json.load(sys.stdin)['access_token'])"
)"

admin_status="$(curl -sS -o "$tmp_dir/admin-dashboard.out" -w "%{http_code}" \
  "$API_BASE_URL/admin/site/dashboard" \
  -H "Authorization: Bearer $token")"

if [ "$admin_status" != "200" ]; then
  echo "FAIL admin-dashboard: expected 200, got $admin_status"
  cat "$tmp_dir/admin-dashboard.out"
  exit 1
fi
echo "OK   admin-dashboard 200"

python3 - "$API_BASE_URL" <<'PY'
import json
import sys
from urllib.request import urlopen

base = sys.argv[1]
home = json.loads(urlopen(f"{base}/public/home").read().decode("utf-8"))
assert len(home["team"]) >= 1
assert len(home["insights"]) >= 1
assert len(home["research"]) >= 1
assert len(home["careers"]) >= 1
print("OK   public-home payload")
PY

echo "Smoke test completed."
