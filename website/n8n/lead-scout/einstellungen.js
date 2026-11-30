// ─────────────────────────────────────────────────────────────
//  Abora Lead-Scout – Einstellungen (in n8n im Knoten „Suchauftrag“ anpassbar)
// ─────────────────────────────────────────────────────────────
const EINSTELLUNGEN = {
  telegramChatId: 'HIER_TELEGRAM_CHAT_ID',   // von @userinfobot, siehe README
  suchenProLauf: 3,                          // so viele Google-Suchen pro Lauf (Kosten!)
  leadsProLauf: 5,                           // höchstens so viele Betriebe pro Nachricht
  minSterne: 4.0,
  minBewertungen: 10,
  gewerke: ['Sanitär Heizung', 'Elektriker', 'Dachdecker', 'Maler', 'Schreinerei', 'Garten- und Landschaftsbau', 'Fliesenleger', 'Heizungsbauer'],
  orte: ['Viernheim', 'Lampertheim', 'Weinheim', 'Mannheim', 'Heddesheim', 'Ladenburg', 'Lorsch', 'Bensheim', 'Heppenheim', 'Hemsbach', 'Schriesheim', 'Bürstadt'],
};
