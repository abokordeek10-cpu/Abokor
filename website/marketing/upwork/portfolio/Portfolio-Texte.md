# Upwork-Portfolio: 4 Einträge (Profil → Portfolio → „+“)

Alle Systeme sind von Abokor für das eigene Unternehmen Abora Automation gebaut. Beispieldaten sind als „Test“ gekennzeichnet.

## 1. AI Inquiry Intake for Trade Businesses (n8n + Claude)
**Bilder:** 02-inquiry-intake-workflow.png, 05-owner-email.png
**Rolle:** Founder, designed and built end to end
**Beschreibung:**
Every inquiry from the website form goes to n8n. Claude (Anthropic API) reads it, rates the urgency (emergency, urgent, normal, can wait), writes a two-line summary and lists what is still missing (address, photos). The owner gets a clear email with click-to-call, the customer gets an approved automatic first reply, and every inquiry is stored per business in a data table for the client dashboard. If the AI is unavailable, the inquiry is still delivered unchanged.
**Skills:** n8n, AI Agent Development, API Integration, Large Language Model, Automation

## 2. Client Dashboard with Login and Per-Business Data Separation
**Bilder:** 06-client-dashboard.png, 04-dashboard-api-workflow.png
**Rolle:** Founder, frontend and n8n backend
**Beschreibung:**
A login page on abora-automation.de where each business signs in with its own access code. The server, not the browser, decides which business is signed in, so nobody can see another company's data. The dashboard shows open and urgent inquiries, contact details, the original message, a weekly overview by channel, and one-tap "mark as done". Backend: n8n webhook, SHA-256 code check, n8n data tables. Shown with test data.
**Skills:** JavaScript, API Integration, n8n, Automation

## 3. Missed-Call Recovery with Twilio SMS and AI Summary
**Bilder:** 03-missed-call-workflow.png
**Rolle:** Founder, designed and built
**Beschreibung:**
When the owner misses a call, the caller hears a short announcement and gets an SMS: "Tell us briefly what it is about." Their reply is matched to the right business, Claude summarizes it and detects emergencies, and the owner gets a short SMS like "EMERGENCY · burst pipe · Viernheim · call back". Multi-business setup with one number per business.
**Skills:** Twilio API, n8n, Large Language Model, Automation

## 4. Business Website abora-automation.de
**Bilder:** 01-website-abora-automation.png
**Rolle:** Founder, design, copy and development
**Beschreibung:**
Website for my automation company, built with Astro and self-hosted on Google Cloud (Frankfurt) with Docker and Caddy (HTTPS). Mobile first, no tracking, contact form connected to the AI inquiry intake above, live demo and customer login.
**Skills:** Website Copywriting, JavaScript, Google Workspace
