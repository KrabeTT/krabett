# KrabeTT Website

## Dateien
- `index.html` – Seitenstruktur
- `style.css` – Design und responsive Layout
- `script.js` – Tabs und YouTube-Video-Feed

## YouTube-Videos aktivieren
1. Öffne `script.js`.
2. Die Kanal-ID von KrabeTT ist bereits in `script.js` eingetragen.
3. Speichere und lade die Datei erneut zu GitHub hoch.

Der Feed nutzt den öffentlichen YouTube-RSS-Feed über rss2json. Der Dienst kann Limits oder Ausfälle haben. Ohne eingetragene Kanal-ID bleibt die Seite trotzdem benutzbar.

## Auf GitHub Pages veröffentlichen
1. Erstelle auf GitHub ein neues Repository, z. B. `krabett-website`.
2. Lade alle drei Dateien (`index.html`, `style.css`, `script.js`) in das Hauptverzeichnis hoch.
3. Öffne **Settings → Pages**.
4. Wähle bei **Build and deployment** die Option **Deploy from a branch**.
5. Wähle den Branch `main` und den Ordner `/ (root)`, dann **Save**.
6. Nach dem Veröffentlichen zeigt GitHub Pages deine Website-Adresse an.

Die Website ist eine statische Seite und benötigt keinen eigenen Server.
