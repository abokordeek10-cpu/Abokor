// ─────────────────────────────────────────────────────────────
//  Abora Lead-Scout – Einstellungen (in n8n im Knoten „Suchauftrag“ anpassbar)
// ─────────────────────────────────────────────────────────────
const EINSTELLUNGEN = {
  telegramChatId: 'HIER_TELEGRAM_CHAT_ID',   // von @userinfobot, siehe README
  suchenProLauf: 12,                         // so viele Google-Suchen pro Lauf (je bis zu 20 Treffer, Kosten!)
  leadsProLauf: 50,                          // höchstens so viele Betriebe pro Lauf
  minSterne: 4.0,
  minBewertungen: 10,
  gewerke: ['Sanitär Heizung', 'Elektriker', 'Dachdecker', 'Maler', 'Schreinerei', 'Garten- und Landschaftsbau', 'Fliesenleger', 'Heizungsbauer'],
  orte: ['Viernheim', 'Lampertheim', 'Weinheim', 'Mannheim', 'Heddesheim', 'Ladenburg', 'Lorsch', 'Bensheim', 'Heppenheim', 'Hemsbach', 'Schriesheim', 'Bürstadt',
    'Heidelberg', 'Ludwigshafen', 'Worms', 'Schwetzingen', 'Hockenheim', 'Leimen', 'Wiesloch', 'Sinsheim', 'Frankenthal', 'Speyer', 'Darmstadt', 'Biblis',
    'Groß-Rohrheim', 'Zwingenberg', 'Edingen-Neckarhausen', 'Ilvesheim', 'Brühl', 'Ketsch', 'Oftersheim', 'Plankstadt', 'Eppelheim', 'Dossenheim', 'Neckargemünd', 'Walldorf'],
};
