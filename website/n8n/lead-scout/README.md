# Abora Lead-Scout (Google Maps → Telegram)

Werktags um 7:15: 3 Google-Maps-Suchen (rotierend über Gewerke × Orte: Region Rhein-Neckar und große Städte in ganz Deutschland abwechselnd) → Filter (≥ 4,0 Sterne, ≥ 10 Bewertungen, eigene Website, in Betrieb, noch nie gemeldet) → Startseite + Impressum laden → Claude prüft (passt? Inhaber, E-Mail nur wenn wörtlich im Impressum, Besonderheit, persönlicher Einstiegssatz) → **eine Telegram-Nachricht** mit bis zu 5 Betrieben. **Es wird nichts an Betriebe verschickt.**

## Einrichten
1. **Google Places API** (Cloud Shell im Projekt `abora-n8n`):
   ```
   gcloud services enable places.googleapis.com apikeys.googleapis.com
   gcloud services api-keys create --display-name="n8n Lead-Scout" --api-target=service=places.googleapis.com
   ```
   Der Schlüssel steht in der Ausgabe („keyString“). In n8n → Credentials → **Header Auth**, Name genau `Google Places API`, Header `X-Goog-Api-Key`, Wert = Schlüssel.
2. **Telegram-Bot:** In Telegram @BotFather → `/newbot` → Namen vergeben → Token kopieren. In n8n → Credentials → **Telegram API**, Name `Telegram Abora`, Token einfügen. Dann deinem neuen Bot einmal „Hallo“ schreiben (sonst darf er dir nicht schreiben).
3. **Chat-ID:** In Telegram @userinfobot öffnen → er zeigt deine ID. Im Workflow im Knoten **„Suchauftrag“** und **„Nichts gefunden“** `HIER_TELEGRAM_CHAT_ID` ersetzen (oder hier in `einstellungen.js` und neu bauen).
4. Import `lead-scout-workflow.json` → bei „Claude prüft“ Zugang **Anthropic API** prüfen → **Jetzt testen** → Nachricht kommt in Telegram → **Publish**.

Gemeldete Betriebe werden gemerkt (nur im aktiven Workflow) und nie doppelt geschickt.
Kosten: Google Places je Suche (monatliches Freikontingent, Preise prüfen) und Claude Haiku (günstigstes Modell) pro geprüftem Betrieb.
