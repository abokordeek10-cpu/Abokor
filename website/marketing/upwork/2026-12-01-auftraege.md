# Upwork-Aufträge – Suche vom 01.12.2026

Konto: Freelancer Basic · **160 Connects** · Bewerben möglich · 0 Bewertungen.
Noch bis zu 102 Connects gratis holen (Profil-Aufgaben: Video-Vorstellung, Zertifikate, verknüpfte Konten …).

Nichts wurde abgeschickt. Bewerbungen nur nach Abus OK, Abu schickt selbst.

## Top 2 (passen genau zu dem, was Abora schon gebaut hat)

| # | Auftrag | Kunde | Konkurrenz | Connects | Link |
|---|---|---|---|---|---|
| 1 | **Booking Automation (Twilio → KI → Housecall Pro)** – Reparaturbetrieb (Hausgeräte), Anrufe aufnehmen, KI zieht Termin-Daten raus, legt Auftrag an | USA, Zahlung verifiziert, 1.280 $ ausgegeben, 5,0 Sterne, noch niemand eingestellt | 50+ Bewerbungen | 18 | https://www.upwork.com/jobs/~022127074066096083837 |
| 2 | **AI Telephone Receptionist** – Verlag (UK), KI-Telefon, FAQ, Weiterleitung, Nachrichten per E-Mail mit Dringlichkeit, Dashboard, in 3 Phasen | UK, verifiziert, 2.784 $ ausgegeben, 5,0 Sterne, stellt immer ein (100 %) | 50+ Bewerbungen | 20 | https://www.upwork.com/jobs/~022127467592780883846 |

Ehrlich: Beide haben viele Bewerber. Wir haben 0 Bewertungen. Chance steigt nur mit sehr konkreter Bewerbung + kleinem bezahlten ersten Schritt.

## Weitere, die passen könnten (nicht genauer geprüft)
- **AI Automation for Trade Businesses** (Australien, 15–30 $/h, 20–50 Bewerber): Jemand will lernen, wie man Handwerksbetrieben mit KI das Büro abnimmt. Passt inhaltlich perfekt, ist aber Beratung/Unterricht. https://www.upwork.com/jobs/~022127493437348327368
- **AI Automation Specialist – Chocolate Brand (Claude API)**, 150 $ fest, Einsteiger, 20–50 Bewerber. Klein, gut für die erste Bewertung. https://www.upwork.com/jobs/~022127577000656695888
- **Simplify Claude AI Agent Setup** (Belgien, 50–150 $/h, 50+ Bewerber, Experte). https://www.upwork.com/jobs/~022127539444669881568

## Nicht bewerben
- Einladung „Paid Car Service Visit Deutschland“ (4Service): Mystery-Shopping, hat nichts mit Automatisierung zu tun → ablehnen oder ignorieren.
- Jobs mit 3–8 $/h, „Executive Assistant Vollzeit“, SMS-Massenversand, Kaltakquise-Jobs.

## Marktsignal (für Abora wichtig)
Ein Anbieter aus Zypern sucht auf Upwork Terminierer für Kaltakquise bei **lokalen Dienstleistern in Deutschland** und bietet: Google-Profil, lokales SEO und **KI-Telefonassistent**. → Direkte Konkurrenz für Abora, das Feld füllt sich.

---

## Bewerbung 1 – Booking Automation (Entwurf, EN)

> I'd start with the hard part you named: creating jobs in Housecall Pro without the MAX plan. Before building anything else, I'd do a small paid check (1–2 days) to prove whether that works reliably, so you don't pay for a workflow that can't finish.
>
> I've built a very similar flow for my own company, Abora Automation (office automation for trade businesses in Germany): a missed or incoming call goes through Twilio, the content is summarized by an AI model, missing information is flagged instead of guessed, and the owner gets a short message. It runs on n8n, self-hosted. Screenshots are in my portfolio, and I can show it live on a call.
>
> How I'd build yours:
> 1. Twilio receives, forwards and records the call (your team still answers every call).
> 2. When the call ends, n8n sends the recording for transcription and has the AI classify it: new confirmed booking / reschedule or cancel / existing job / spam.
> 3. Only confirmed new bookings continue. The AI extracts the fields you listed and must leave a field empty if it wasn't said. Anything incomplete or unclear goes to the dispatcher, not into Housecall Pro.
> 4. Customer lookup first, then create the customer and job. A call ID stored with each job stops duplicates, also when a step is retried.
> 5. Recording link + short summary go into the private notes. Then the flow checks that the job really exists and alerts the dispatcher if not.
>
> Stack: Twilio + n8n (self-hosted, no per-task fees) + one AI API. Expected running cost: Twilio usage, the AI calls per conversation and a small server. I'll give you exact numbers after the feasibility check.
>
> Everything runs on your own accounts, and you get full admin access and documentation.
>
> One question: do you already have an export or webhook from Housecall Pro that we could use to check for existing customers?
>
> Abokor

**Angebot:** Phase 1 Machbarkeit Housecall Pro: fest 150–200 $. Danach Festpreis für den Rest (Vorschlag 600–900 $, je nach Ergebnis der Prüfung).
**Achtung:** Browser-Automatisierung bei Housecall Pro vorher in deren Nutzungsbedingungen prüfen. Wenn das verboten ist, offen sagen.

## Bewerbung 2 – AI Telephone Receptionist (Entwurf, EN)

Muss mit **„AI Publishing Receptionist“** anfangen (Pflicht vom Kunden).

> AI Publishing Receptionist
>
> I'd suggest we start only with your Phase 1 (MVP) as a fixed-price milestone and agree on Phases 2 and 3 once you've heard it answering real calls.
>
> What I've built that matches your Phase 1, for my own company Abora Automation (an office assistant for trade businesses in Germany):
> - a voice agent on ElevenLabs that answers calls and openly says it is automated
> - missed call → SMS → AI summary → message to the owner
> - incoming requests rated by urgency and type and emailed to the right person, then stored for follow-up
> - a client dashboard with login where each business sees only its own requests
> Screenshots are in my portfolio, and I can give you a live demo on a call.
>
> Stack I'd recommend: ElevenLabs Conversational AI (natural British English voices, knowledge base your staff can edit without code) + Twilio or your SIP provider (you keep your number, calls are forwarded) + n8n for emails, routing rules, logging and the dashboard. Data stays in EU servers where possible. No card details are taken by the AI; payments and refunds always go to a person.
>
> Phase 1 plan (about 2–3 weeks):
> 1. Week 1: knowledge base from your FAQs, voice and greeting, opening hours and UK bank holidays, test number for you to call.
> 2. Week 2: routing and warm transfer, out-of-hours messages, transcription → summary → email to the right department, complaint detection and escalation.
> 3. Week 3: testing with your staff, fixes, handover documentation, then 30 days of support.
>
> Monthly running cost depends mostly on call minutes. I'll give you an exact estimate once I know your average calls per day and call length.
>
> Two questions: Which phone system do you use today? And roughly how many calls a day do you get?
>
> Abokor

**Angebot:** Phase 1 fest, Vorschlag 1.200–1.800 $ (großes Projekt; lieber realistisch als billig).
**Ehrlich:** Twilio ist bei uns noch ein Testkonto, der Telefonassistent noch nicht bei einem echten Kunden live. In der Bewerbung steht deshalb nur „built“, nicht „in production for clients“.
