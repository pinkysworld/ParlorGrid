# ParlorGrid — Website & Store-Paket

Statische Landingpage (GitHub Pages) und Steamworks-Store-Paket für **ParlorGrid**, ein Krimi-Logikrätselspiel im Art-déco-Grandhotel Marbrisa (1927).

## Struktur / Structure

- `index.html`, `en/index.html` — Zweisprachige Landingpage (DE / EN), ohne Tracker, ohne externe Skripte oder Webfonts
- `style.css` — Art-déco-Stylesheet (Nachtblau, Messing, Creme), Schriften wie im Spiel lokal in `assets/fonts/` (Libre Caslon Text, Inter; OFL)
- `fall.js` — Fall 1 zum Ausprobieren; Texte und Lösung aus `game/cases/case_001.json`
- `assets/art/`, `assets/shots/` — Bilder und Bildschirmfotos aus dem Spiel (WebP)
- `anleitung.html`, `en|fr|es|it|pt-br/guide.html` — Spielanleitung in sechs Sprachen, erzeugt mit `tools/website_anleitung.py` aus dem Spielprojekt (nicht von Hand ändern)
- `impressum.html`, `privacy.html`, `en/imprint.html`, `en/privacy.html` — Anbieterangaben und Datenschutz
- `assets/` — Icon, Favicons (`favicon.ico`, `favicon.png`, `apple-touch-icon.png`), Open-Graph-Bild (`og-image.png`, 1200×630)
- `steam/` — gerenderte Steamworks-Kapselbilder (`header.png`, `small.png`, `main.png`, `vertical.png`, `library_capsule.png`, `library_hero.png`, `logo.png`)

## Lokale Vorschau / Local Preview

```bash
python3 -m http.server 8000
```

Danach im Browser `http://localhost:8000/` (DE) oder `http://localhost:8000/en/` (EN) öffnen.

## Hinweise vor Veröffentlichung / Pre-Launch TODOs

1. In `index.html` und `en/index.html` die Kommentare `TODO-STEAM-URL` durch den Steam-Link ersetzen (Microsoft Store ist seit 30.12.2026 verlinkt).
2. Den Google-Play-Knopf in beiden Startseiten erst einblenden, wenn die App dort öffentlich ist; dann den Markenhinweis für Google Play und das Google-Play-Logo ergänzen.
