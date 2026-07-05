import httpx
from bs4 import BeautifulSoup

WIKIPEDIA_SEARCH_URL = "https://en.wikipedia.org/w/index.php"


def get_extended_synopsis(title: str) -> str | None:
    """Scrape the intro paragraphs of a movie/show's Wikipedia page."""
    try:
        response = httpx.get(
            WIKIPEDIA_SEARCH_URL,
            params={"search": f"{title} film", "title": "Special:Search", "fulltext": "1"},
            timeout=10,
            follow_redirects=True,
        )
        response.raise_for_status()
    except httpx.HTTPError:
        return None

    soup = BeautifulSoup(response.text, "html.parser")
    content = soup.select_one("#mw-content-text")
    if content is None:
        return None

    paragraphs = []
    for p in content.select("p"):
        text = p.get_text(strip=True)
        if text:
            paragraphs.append(text)
        if len(paragraphs) >= 3:
            break

    return "\n\n".join(paragraphs) if paragraphs else None
