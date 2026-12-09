"""Clearstream Apify — Python Sync & Standby Starter (all 20 pure-HTTP Actors)."""
import os
import json
import urllib.request

TOKEN = os.environ.get("APIFY_TOKEN", "")
if not TOKEN:
    raise SystemExit("Set APIFY_TOKEN (free $5/mo at https://console.apify.com/settings/integrations)")


def run_clearstream(actor_slug: str, payload: dict) -> list:
    apify_id = actor_slug.replace("/", "~")
    url = f"https://api.apify.com/v2/acts/{apify_id}/run-sync-get-dataset-items?clean=true&timeout=120"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {TOKEN}"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=130) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    items = run_clearstream(
        "clearstream/google-ads-transparency-api",
        {"queries": ["stripe.com"], "region": "US", "maxCreatives": 5},
    )
    print(f"Extracted {len(items)} ad creatives")
    if items:
        print(json.dumps(items[0], indent=2)[:800])
