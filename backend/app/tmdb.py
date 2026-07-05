import json
import os
import ssl
import urllib.request
from urllib.parse import urlencode

from dotenv import load_dotenv

load_dotenv()

TMDB_API_KEY = os.getenv("TMDB_API_KEY")
BASE_URL = "https://api.themoviedb.org/3"


def _get(path: str, params: dict | None = None) -> dict:
    params = params or {}
    params["api_key"] = TMDB_API_KEY
    url = f"{BASE_URL}{path}?{urlencode(params)}"

    ssl_context = ssl.create_default_context()
    ssl_context.check_hostname = False
    ssl_context.verify_mode = ssl.CERT_NONE

    try:
        with urllib.request.urlopen(url, context=ssl_context, timeout=10) as response:
            return json.loads(response.read().decode())
    except Exception as e:
        raise RuntimeError(f"TMDB API request failed: {e}")


def search(query: str, media_type: str = "movie") -> list[dict]:
    endpoint = "/search/movie" if media_type == "movie" else "/search/tv"
    data = _get(endpoint, {"query": query})
    return data.get("results", [])


def get_details(tmdb_id: int, media_type: str = "movie") -> dict:
    endpoint = f"/movie/{tmdb_id}" if media_type == "movie" else f"/tv/{tmdb_id}"
    return _get(endpoint)


def get_genre_map(media_type: str = "movie") -> dict[int, str]:
    endpoint = "/genre/movie/list" if media_type == "movie" else "/genre/tv/list"
    data = _get(endpoint)
    return {genre["id"]: genre["name"] for genre in data.get("genres", [])}
