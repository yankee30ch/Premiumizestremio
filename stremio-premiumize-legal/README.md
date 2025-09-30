# Stremio Premiumize (Legal) Add-on

A **legal** Stremio add-on you can customize:
- **IMDb posters & metadata** via OMDb
- **Your own licensed streams** either
  - by mapping IMDb IDs to direct HTTPS streams you control, or
  - by scanning a folder in **Premiumize Cloud** (files you uploaded and have rights to)
- Deployable to any cloud that runs Node or Docker.

> This template **does not** fetch torrents or magnets and is not a Torrentio clone.
> It is designed to help you build a legal add-on for your own or public-domain content.

---

## Quick Start

1) Install
```bash
npm ci
```

2) Configure
- Copy `.env.example` to `.env` and fill the values:
  - `OMDB_KEY` (required) — get one from https://www.omdbapi.com/apikey.aspx
  - `PREMIUMIZE_API_KEY` (optional) — only needed if you want to list your Premiumize Cloud files
  - `PREMIUMIZE_FOLDER_ID` (optional) — a Premiumize Cloud folder id to scan for files
- Edit `imdb_map.json` to map IMDb IDs to **direct** stream URLs you control and have rights to.

3) Run
```bash
node index.js
```

4) In Stremio → Add-ons → Install via URL, paste:
```
http://YOUR_HOST:7000/manifest.json
```

---

## Catalogs
- **Search Movies** and **Search Series**: type a title; results are pulled from OMDb (wrapping IMDb) with posters.
- **My Library (PM Cloud)**: optional; if you set `PREMIUMIZE_API_KEY` and `PREMIUMIZE_FOLDER_ID`, the add-on lists playable
  files from your Premiumize Cloud folder and tries to detect IMDb IDs from filenames (best-effort).

## Streams
- For a given IMDb ID, the add-on will:
  1. Check `imdb_map.json` for a direct HTTPS URL (your server/CDN).
  2. If not found and Premiumize credentials are configured, try to find a matching file in your Premiumize Cloud folder.
- Returned streams are **direct file URLs** or Premiumize file links — **never torrents**.

## Legal
You are responsible for ensuring you have the rights to stream any content you expose. This template does not support
fetching torrents or magnets and should not be used to access unauthorized content.

---

## Deploy

### Docker
```bash
docker build -t stremio-premiumize-legal .
docker run -p 7000:7000 --env-file .env stremio-premiumize-legal
```

### Render / Fly.io / Heroku
- Create a new Node/Docker service
- Set environment variables (`OMDB_KEY`, optionally `PREMIUMIZE_API_KEY`, `PREMIUMIZE_FOLDER_ID`)
- Expose port `7000`
- Healthcheck: `GET /health` should return 200

---

## Customizing
- Edit `catalogs.js` to add your own curated lists (e.g., public-domain classics).
- Edit `imdb_map.json` to map IMDb IDs to URLs.
- Add authentication in `index.js` if you want to restrict who can access your add-on.
