# Abora Automation – Gesamtkontext (Übergabe für neue Sitzungen)

Stand: 06.12.2026. Diese Datei zuerst lesen. Sie fasst zusammen, was in der Aufbau-Sitzung entschieden und gebaut wurde.
Keine Passwörter, API-Schlüssel, Zugangscodes oder den Demo-Code hier eintragen (das GitHub-Repo ist öffentlich).

## 0. NEUAUSRICHTUNG (06.12.2026, hat Vorrang vor allem darunter)
- **Neuer Name:** **Abora Consulting**, Unterzeile **„Consulting & Implementation“**.
- **Keine Handwerker mehr als Zielgruppe.** Neu: Beratung und Umsetzung für Unternehmen allgemein (Vorschlag: kleine und mittlere Firmen, ca. 5–100 Mitarbeiter; Branchen später eingrenzen).
- **Leistungen (Entwurf):** Abläufe automatisieren (n8n), KI-Assistenten (Chatbots, E-Mails, Wissensdatenbank), Anbindung an Firmen-Software (Microsoft 365, Google Workspace, CRM, Buchhaltung), Telefon-Assistent, Dashboards, Websites. **Videos (auch KI-Videos)** werden mit angeboten, stehen aber nicht im Namen.
- **Ablauf beim Kunden (Vorschlag):** kostenloses Erstgespräch → Analyse/Workshop → Umsetzung (Projektpreis) → monatliche Betreuung. **Preise noch offen**, nichts erfinden.
- **Ali Reza Ansari ist wieder dabei, als Mitinhaber.** Damit wird die Firma eine **GbR** (Abokor Deek Osman & Ali Reza Ansari). Offen: Gesellschaftsvertrag (inkl. Ausstiegsregel), Gewerbe ummelden, Finanzamt, Geschäftskonto, neues Impressum/Datenschutz (nur wörtlich von den Inhabern übernehmen). Aufteilung-Vorschlag: Ali Vertrieb/Erstgespräche, Abokor Technik/Umsetzung (mit Claude).
- **Noch nicht umgesetzt:** Website, Marketing-Grunddatei (`.agents/product-marketing.md`), Upwork, Vertriebshandbuch stehen noch auf dem alten Handwerker-Stand. Umbau erst nach Preisen und GbR-Impressum.
- Alles in Abschnitt 1–5 zu Handwerkern, Paketpreisen und „Ali ausgestiegen“ ist **überholt**, bleibt nur als Verlauf stehen.

## 1. Firma und Inhaber
- **Abora Automation**, Einzelunternehmen, Kleinunternehmer nach § 19 UStG (keine Umsatzsteuer).
- **Inhaber:** Abokor Deek Osman („Abu“), Werkstraße 29, 68519 Viernheim, 0176 87823235, abokorosman@abora-automation.de
- ~~Ali Reza Ansari ist am 23.11.2026 ausgestiegen.~~ **Überholt: Ali ist seit 06.12.2026 wieder dabei, als Mitinhaber (siehe Abschnitt 0).**
- **Kommunikation mit Abokor:** Deutsch, Du-Form, einfache Sprache, kurze Schritte, Screenshots statt Fachbegriffe.
- **Stand:** noch **0 zahlende Kunden**. Ziel: 3 zahlende Pilotbetriebe bis 31.01.2027. Vision: eigene Automatisierungsplattform, später weitere Branchen.

## 2. Produkt und Positionierung
- **Hauptbotschaft:** „Weniger Büro. Mehr Feierabend.“ Darunter: „Du machst das Handwerk. Wir machen den Rest.“
- Gemeint ist **Büroarbeit rund um Kunden** (Anfragen, Rückrufe, Termine, Angebote, Nachfassen, Rechnungen), **nicht** staatliche Bürokratie (Lohn, Steuer, Arbeitsschutz). Nie „rechtssicher“ oder „GoBD-konform“ versprechen.
- Auftritt als Firma mit fertigem Produkt („Büro-Assistent“), nicht als „KI-Typ“. KI wird offen genannt (Claude von Anthropic), aber nicht in Überschriften.
- **Zielkunden:** Handwerksbetriebe mit Website und E-Mail, Google ≥ 4,0 Sterne bei ≥ 10 Bewertungen, ca. 3–20 Mitarbeiter. Keine Ein-Mann-Betriebe ohne Website.
- **Hauptbutton überall:** „Kostenloser Büro-Check“ (ca. 20 Min., größten Zeitfresser finden, Beispiel aus dem Gewerk zeigen).

### Pakete (seit 23.11.2026, Endpreise, § 19 UStG)
| Paket | Einrichtung | Monat | Inhalt |
|---|---|---|---|
| Start | 799 € (Pilot 399 € für die ersten 3) | 299 € | Kundenanfragen (Telefon/verpasster Anruf → SMS, WhatsApp, E-Mail, Website), Erstantwort, Vorsortieren, Dashboard, Wochenbericht |
| Business | 1.499 € | 599 € | + Telefonassistent (sagt offen, dass er automatisch ist), Termine, Angebotsentwürfe |
| Komplett | 2.999 € | 999 € | + Rechnungen (auch E-Rechnung), Nachfassen, Zahlungserinnerungen, Bewertungen, Anbindung an Bürosoftware |
- **Freigabe-Regel:** feste, vorher freigegebene Erstantworten gehen automatisch raus; Angebote, Rechnungen und Erinnerungen nur nach Freigabe des Kunden.
- Fester Nutzungsumfang für Telefon/KI je Paket, mehr nur nach Zustimmung. Betreuung monatlich kündbar, Aufbau 2–4 Wochen.
- Abokors Entscheidung: Die Website zeigt das vollständige Produkt; er baut alles bis zum ersten Kunden fertig.
- Wert-Argument im Vertriebshandbuch (Abschnitt 3b): Vergleich mit Büro-Aushilfe zum Mindestlohn (14,60 € ab 2027, mit Abgaben ca. 19 €/h).

## 3. Technik (was steht)
- **Repo:** github.com/abokordeek10-cpu/Abokor (öffentlich). Arbeits-Branches `relaunch-blueprint` und `abora-website` (gleich halten). Website-Pakete auf Branch `website-dist`.
- **Website:** Astro in `website/`, Regeln in `website/CLAUDE.md` (Design „Industrial Tech + Digital Blueprint“, dunkel, Gelb #FFC83D). Seiten u. a. Start, Lösungen, Preise, Über uns, Kontakt, `/demo` (mit Code geschützt), `/dashboard` (Kunden-Login).
- **Server:** Google Cloud, Projekt `abora-n8n`, VM `abora-server`, europe-west3-a (Frankfurt), e2-medium, feste IP **34.185.216.254**. Docker: Caddy (HTTPS) + n8n. Einrichtung: `website/deploy/google-cloud-einrichten.sh`. Startguthaben 300 $ / 90 Tage (danach Upgrade nötig, sonst wird die VM angehalten).
- Alter Hetzner-Server (2.31.26.76) wurde am 26.11.2026 gelöscht.
- **DNS:** abora-automation.de bei **Squarespace** (A-Einträge @, www, n8n → 34.185.216.254). tran-koch.de (Website eines Freundes, auch auf dem Server) bei IONOS, noch auf alter IP.
- **Website aktualisieren** (Cloud Shell im Browser, nicht Mac-Terminal):
  `gcloud compute ssh abora-server --zone=europe-west3-a --quiet --command="curl -fsSL https://raw.githubusercontent.com/abokordeek10-cpu/Abokor/<commit>/abora-website.tar.gz | sudo tar -xz -C /var/www/abora-automation.de"`
- **n8n:** n8n.abora-automation.de. Workflows (Bauskripte im Repo):
  - `website/n8n/anfragen/` – Anfragen-Eingang: Formular → Claude (Dringlichkeit, Zusammenfassung, fehlende Angaben) → E-Mail an Chef → Erstantwort → Data Table `abora_anfragen`. Mehrere Betriebe über `betriebe.js` (`abora` = eigenes Formular, `test-sanitaer` = Testbetrieb).
  - `website/n8n/dashboard/` – Dashboard-API (Login per Zugangscode, SHA-256-Prüfsummen in `zugaenge.js`, Daten nur vom eigenen Betrieb).
  - `website/n8n/rueckruf/` – verpasster Anruf → Twilio-SMS → Claude-Zusammenfassung → SMS an Chef.
  - `website/n8n/lead-scout/` – Lead-Scout: werktags Google-Maps-Suche (Places API) → Filter → Impressum → Claude Haiku (günstig) → Telegram-Nachrichten an Abokor, bis 50 Betriebe pro Lauf (nichts wird an Betriebe verschickt).
  - Recherche-Agent (Zielkunden finden) und Demo-Workflow; Trend-Scout gehört zum GTA-Projekt des Bruders.
  - Zugänge in n8n: „Anthropic API“ (Header Auth x-api-key), SMTP (Google Workspace). Twilio: Testkonto, eigene Nummer noch klären.
- **ElevenLabs:** geklonte Stimme „meine stimme“ (Voice-ID d0sz7I0K0CRY3FtLuSu0), Agent „Abora Rückruf-Assistent“.
- **Claude Console:** Ausgabenlimit 20 $/Monat.

## 4. Vertrieb und Marketing
- Vertriebshandbuch und Gesprächsleitfaden: `website/marketing/vertrieb/` (ursprünglich für Ali, jetzt für Abokor).
- Strategie: `website/marketing/STRATEGIE-90-TAGE.md`. Founder-Analyse: `founder/`.
- **Recht:** Werbe-E-Mails/SMS an Firmen ohne Einwilligung sind nach § 7 UWG unzulässig; Abokor hat entschieden, trotzdem einzelne persönliche E-Mails zu schicken (je Betrieb nur eine, keine Serien). Claude verschickt sie nicht selbst, sondern legt höchstens Entwürfe an. Anrufe bei Firmen mit mutmaßlichem Interesse und Briefe sind erlaubt. KI-Anrufe nur mit Einwilligung und Offenlegung.
- **Upwork:** Freelancer-Profil „Abokor O.“ umgestellt auf „n8n & AI Automation Expert …“, Abora als Firma und Referenzprojekt eingetragen. Portfolio-Bilder und -Texte: `website/marketing/upwork/portfolio/`. Stundensatz noch 25 $ (Empfehlung 45 $), 0 Connects.
- **Marketing-Team:** Agent `marketing-team` (`.claude/agents/marketing-team.md`) mit Grunddatei `.agents/product-marketing.md` und Logbuch `website/marketing/MARKETING-LOGBUCH.md`.
- **Skills im Projekt:** Founder-Skills (`founder-*`) und 53 Marketing-Skills von Corey Haines (MIT) in `.claude/skills/`. Bei cold-email/prospecting/sms deutsches Recht beachten.
- Kandidaten für erste Ansprache (Daten noch prüfen): Beikert GmbH (Viernheim), Hans Winkenbach GmbH (Viernheim), Ringhof Elektro GmbH (Viernheim), Pfrang OHG (Weinheim), Hill Sanitär GmbH (Weinheim).

## 5. Offene Aufgaben (Checkliste Start-Paket)
1. n8n auf dem neuen Server einrichten: Konto, Zugänge, Workflows importieren, Tabelle anlegen, testen.
2. Twilio: Upgrade, Nummer, Rückruf live testen; Anrufe in die Anfragen-Tabelle schreiben.
3. Sicherheit: Backups (n8n), Fehler-Alarm, Kostenlimits.
4. Recht: AV-Vertrag, Kundenvertrag, n8n-Lizenz prüfen; **Datenschutzerklärung nennt noch Hetzner** – neuen Text vom Inhaber wörtlich einbauen.
5. Freigaben im Dashboard (Angebote, Rechnungen) bauen, bevor Business/Komplett verkauft wird.
6. Google-Unternehmensprofil (Logo/Titelbild hochladen), Terminbuchungs-Link (`KALENDER_URL`).
7. GitHub-Repo auf privat stellen (danach neuen Deploy-Weg einrichten).

## 6. Regeln für jede Sitzung
- Vor Änderungen an Server, Proxy oder Docker: Backup, erklären, auf Abokors OK warten. n8n darf nicht kaputtgehen.
- Impressum und Datenschutz nur wörtlich vom Inhaber übernehmen.
- Keine erfundenen Kunden, Bewertungen, Zahlen oder Einsparungen.
- Nie nach Passwörtern oder Schlüsseln im Chat fragen; Abokor trägt sie selbst ein.
- Nichts automatisch posten oder verschicken ohne ausdrückliches OK.
- Commits mit den Attributionszeilen der jeweiligen Sitzung; beide Branches pushen.
