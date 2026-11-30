// Abora Lead-Scout – 5. Telegram-Nachricht bauen und gemeldete Betriebe merken
//@@EINSTELLUNGEN@@
const vorher = $('Claude-Auftrag').all();
const speicher = $getWorkflowStaticData('global');
speicher.gesehen = speicher.gesehen || {};
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const blöcke = [];
$input.all().forEach((item, i) => {
  const l = vorher[i].json;
  speicher.gesehen[l.placeId] = Date.now();
  const r = item.json;
  let d = null;
  if (r.statusCode === 200 && r.body && r.body.stop_reason !== 'refusal') {
    try { d = JSON.parse((r.body.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('')); } catch (e) { d = null; }
  }
  // Sicherung: E-Mail nur, wenn sie wirklich im Impressum steht
  if (d && d.email && !l.impressum.toLowerCase().includes(d.email.toLowerCase())) d.email = null;
  if (d && d.passt === false) return;
  blöcke.push([
    `🏢 <b>${esc(l.name)}</b>`,
    `⭐ ${l.sterne} (${l.bewertungen} Bewertungen) · ${esc(d?.gewerk || '')}`,
    `📍 ${esc(l.adresse)}`,
    d?.inhaber ? `👤 ${esc(d.inhaber)}${d.teamgroesse ? ' · Team: ' + esc(d.teamgroesse) : ''}` : (d?.teamgroesse ? `👥 Team: ${esc(d.teamgroesse)}` : null),
    l.telefon ? `📞 ${esc(l.telefon)}` : null,
    d?.email ? `✉️ ${esc(d.email)} (aus Impressum)` : '✉️ keine E-Mail im Impressum gefunden',
    `🌐 ${esc(l.website)}`,
    d?.besonderheit ? `💡 ${esc(d.besonderheit)}` : null,
    d?.einstieg ? `✍️ <i>${esc(d.anrede ? d.anrede + ',\n' : '')}${esc(d.einstieg)}</i>` : null,
    `🗺 <a href="${esc(l.maps)}">Google Maps</a>`,
  ].filter(Boolean).join('\n'));
});
const kopf = `🔎 <b>Abora Lead-Scout</b> · ${new Date().toLocaleDateString('de-DE')}\n`;
const text = blöcke.length
  ? kopf + `Neue passende Betriebe: ${blöcke.length}\n\n` + blöcke.join('\n\n────────\n\n') + '\n\nNur zur Info: Nichts wurde verschickt.'
  : kopf + 'Heute keine neuen passenden Betriebe gefunden.';
return [{ json: { chatId: EINSTELLUNGEN.telegramChatId, text: text.slice(0, 4000) } }];
