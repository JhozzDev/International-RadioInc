import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

RADIO_BROWSER_BASE = "https://de1.api.radio-browser.info/json"
HEADERS = {"User-Agent": "RadioIn1.0"}
TIMEOUT = 30

app = FastAPI()

origins = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:3000,https://radiolanguage.onrender.com",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _fetch_stations(path: str, params: dict | None = None):
    response = requests.get(
        f"{RADIO_BROWSER_BASE}{path}",
        headers=HEADERS,
        params=params or {},
        timeout=TIMEOUT,
    )
    response.raise_for_status()
    return response.json()


@app.get("/ping")
def ping():
    return {"status": "OK"}


@app.get("/radios")
def get_radios(country: str):
    try:
        radios = _fetch_stations(f"/stations/bycountry/{country}")
    except requests.RequestException as exc:
        raise HTTPException(status_code=502, detail=f"Radio-browser error: {exc}")

    return [
        {
            "id": i.get("stationuuid"),
            "name": i.get("name"),
            "country": i.get("country"),
            "language": i.get("language"),
            "url": i.get("url_resolved"),
            "icon": i.get("favicon"),
            "geo_lat": i.get("geo_lat"),
            "geo_long": i.get("geo_long"),
        }
        for i in radios
        if i.get("url_resolved")
    ]


@app.get("/all")
def get_all():
    try:
        radios = _fetch_stations(
            "/stations",
            {"limit": 1000, "hidebroken": "true", "has_geo_info": "true"},
        )
    except requests.RequestException as exc:
        raise HTTPException(status_code=502, detail=f"Radio-browser error: {exc}")

    return [
        {
            "id": i.get("stationuuid"),
            "name": i.get("name"),
            "country": i.get("country"),
            "language": i.get("language"),
            "url": i.get("url_resolved"),
            "icon": i.get("favicon"),
            "geo_lat": i.get("geo_lat"),
            "geo_long": i.get("geo_long"),
        }
        for i in radios
        if i.get("url_resolved") and i.get("geo_lat") and i.get("geo_long")
    ]


@app.get("/test")
def test(country: str = "Colombia"):
    try:
        return _fetch_stations(f"/stations/bycountry/{country}")
    except requests.RequestException as exc:
        raise HTTPException(status_code=502, detail=str(exc))
