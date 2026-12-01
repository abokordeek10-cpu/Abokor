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
  // Region und ganz Deutschland abwechselnd (Entscheidung Abu 01.12.2026)
  orte: [
    'Viernheim', 'Frankfurt am Main', 'Lampertheim', 'Stuttgart', 'Weinheim', 'Karlsruhe', 'Mannheim',
    'Mainz', 'Heddesheim', 'Wiesbaden', 'Ladenburg', 'Köln', 'Lorsch', 'Düsseldorf', 'Bensheim', 'München',
    'Heppenheim', 'Hamburg', 'Hemsbach', 'Berlin', 'Schriesheim', 'Nürnberg', 'Bürstadt', 'Augsburg',
    'Heidelberg', 'Freiburg im Breisgau', 'Ludwigshafen', 'Kaiserslautern', 'Worms', 'Saarbrücken',
    'Schwetzingen', 'Würzburg', 'Hockenheim', 'Heilbronn', 'Leimen', 'Pforzheim', 'Wiesloch',
    'Offenbach am Main', 'Sinsheim', 'Hanau', 'Frankenthal', 'Aschaffenburg', 'Speyer', 'Koblenz',
    'Darmstadt', 'Trier', 'Biblis', 'Bonn', 'Groß-Rohrheim', 'Dortmund', 'Zwingenberg', 'Essen',
    'Edingen-Neckarhausen', 'Duisburg', 'Ilvesheim', 'Bochum', 'Brühl', 'Wuppertal', 'Ketsch', 'Münster',
    'Oftersheim', 'Bielefeld', 'Plankstadt', 'Hannover', 'Eppelheim', 'Bremen', 'Dossenheim', 'Leipzig',
    'Neckargemünd', 'Dresden', 'Walldorf', 'Erfurt', 'Kassel', 'Göttingen', 'Regensburg', 'Ingolstadt',
    'Ulm', 'Reutlingen', 'Tübingen', 'Esslingen am Neckar', 'Ludwigsburg', 'Konstanz', 'Gießen', 'Fulda',
    'Bamberg', 'Bayreuth', 'Osnabrück', 'Oldenburg', 'Braunschweig', 'Magdeburg', 'Halle (Saale)', 'Kiel',
    'Lübeck', 'Rostock', 'Aachen', 'Mönchengladbach', 'Krefeld', 'Paderborn', 'Siegen',
    'Landau in der Pfalz', 'Neustadt an der Weinstraße', 'Bad Kreuznach', 'Rüsselsheim am Main',
    'Baden-Baden', 'Offenburg', 'Villingen-Schwenningen'],
};
