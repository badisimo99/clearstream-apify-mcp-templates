"""Clearstream Apify Actors — Python Quickstart.

Install:
    pip install apify-client

Usage:
    export APIFY_TOKEN="your_apify_token"
    python3 examples/quickstart.py
"""

import os
from apify_client import ApifyClient


def main() -> None:
    token = os.environ.get("APIFY_TOKEN")
    if not token:
        raise SystemExit("Set APIFY_TOKEN before running (https://console.apify.com/settings/integrations)")

    client = ApifyClient(token)

    # 1. Extract YouTube transcript, chapters & overlapping RAG chunks
    yt_run = client.actor("clearstream/youtube-transcript-chapters-mcp").call(
        run_input={
            "urls": ["https://www.youtube.com/watch?v=aircAruvnKk"],
            "languages": ["en"],
            "includeChapters": True,
            "includeMarkdown": True,
            "includeRagChunks": True,
            "ragChunkMaxChars": 2000,
            "ragChunkOverlapChars": 200,
        }
    )
    yt_items = list(client.dataset(yt_run["defaultDatasetId"]).iterate_items())
    print(f"YouTube transcripts fetched: {len(yt_items)}")

    # 2. Fetch fresh remote LinkedIn jobs without login or cookies
    li_run = client.actor("clearstream/linkedin-jobs-realtime-api").call(
        run_input={
            "keywords": "AI Engineer",
            "location": "United States",
            "publishedAt": "r86400",
            "workplaceType": ["remote"],
            "sortBy": "most_recent",
            "maxResults": 10,
            "includeJobDescription": True,
        }
    )
    li_items = list(client.dataset(li_run["defaultDatasetId"]).iterate_items())
    print(f"LinkedIn jobs fetched: {len(li_items)}")


if __name__ == "__main__":
    main()
