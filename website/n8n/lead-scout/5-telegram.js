// Abora Lead-Scout – 5. Telegram-Nachricht bauen und gemeldete Betriebe merken
//@@EINSTELLUNGEN@@
const speicher = $getWorkflowStaticData('global');
speicher.gesehen = speicher.gesehen || {};
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const blöcke = $input.all().map((item) => {
  const l = item.json;
  speicher.gesehen[l.placeId] = Date.now();
  return [
    `🏢 <b>${esc(l.name)}</b>`,
    `⭐ ${l.sterne} (${l.bewertungen} Bewertungen)${l.meister ? ' · Meisterbetrieb' : ''}${l.jahr ? ' · seit ' + l.jahr : ''}`,
    `📍 ${esc(l.adresse)}`,
    l.inhaber ? `👤 ${esc(l.inhaber)}` : null,
    l.telefon ? `📞 ${esc(l.telefon)}` : null,
    l.email ? `✉️ ${esc(l.email)} (aus Impressum)` : '✉️ keine E-Mail im Impressum gefunden',
    `🌐 ${esc(l.website)}`,
    `✍️ <i>${esc(l.anrede)}, ${esc(l.einstieg)}</i>`,
    `🗺 <a href="${esc(l.maps)}">Google Maps</a>`,
  ].filter(Boolean).join('\n');
});
const kopf = `🔎 <b>Abora Lead-Scout</b> · ${new Date().toLocaleDateString('de-DE')}`;
if (!blöcke.length) return [{ json: { chatId: EINSTELLUNGEN.telegramChatId, text: kopf + '\nHeute keine neuen passenden Betriebe gefunden.' } }];
// Telegram erlaubt ca. 4096 Zeichen pro Nachricht: in Teile aufteilen
const teile = [];
let aktuell = '';
for (const b of blöcke) {
  if (aktuell && (aktuell + '\n\n────────\n\n' + b).length > 3700) { teile.push(aktuell); aktuell = b; }
  else aktuell = aktuell ? aktuell + '\n\n────────\n\n' + b : b;
}
if (aktuell) teile.push(aktuell);
return teile.map((t, i) => ({ json: { chatId: EINSTELLUNGEN.telegramChatId,
  text: `${kopf} · Teil ${i + 1}/${teile.length}\nNeue passende Betriebe gesamt: ${blöcke.length}\n\n${t}` + (i === teile.length - 1 ? '\n\nNur zur Info: Nichts wurde verschickt.' : '') } }));
