"""Baut den n8n-Workflow „Abora Lead-Scout (Google Maps → Telegram)“.
Aufruf: python3 baue-workflow.py  → lead-scout-workflow.json"""
import json, uuid, pathlib

hier = pathlib.Path(__file__).parent
code = lambda f: (hier / f).read_text(encoding='utf-8')
einst = 'const EINSTELLUNGEN' + code('einstellungen.js').split('const EINSTELLUNGEN', 1)[1]
mit = lambda f: code(f).replace('//@@EINSTELLUNGEN@@', einst)

def node(name, typ, version, pos, params, **extra):
    return {'id': str(uuid.uuid4()), 'name': name, 'type': typ, 'typeVersion': version,
            'position': pos, 'parameters': params, **extra}

def text_laden(name, pos, url):
    return node(name, 'n8n-nodes-base.httpRequest', 4.2, pos, {
        'method': 'GET', 'url': url, 'sendHeaders': True,
        'headerParameters': {'parameters': [{'name': 'User-Agent', 'value': 'Mozilla/5.0 (compatible; AboraLeadScout/1.0)'}]},
        'options': {'timeout': 15000, 'response': {'response': {'responseFormat': 'text', 'neverError': True, 'outputPropertyName': 'data'}}},
    }, onError='continueRegularOutput')

nodes = [
    node('Werktags 7:15', 'n8n-nodes-base.scheduleTrigger', 1.2, [0, 100],
         {'rule': {'interval': [{'field': 'cronExpression', 'expression': '15 7 * * 1-5'}]}}),
    node('Jetzt testen', 'n8n-nodes-base.manualTrigger', 1, [0, 300], {}),
    node('Suchauftrag', 'n8n-nodes-base.code', 2, [220, 200], {'jsCode': mit('1-suchauftrag.js')}),
    node('Google Maps suchen', 'n8n-nodes-base.httpRequest', 4.2, [440, 200], {
        'method': 'POST', 'url': 'https://places.googleapis.com/v1/places:searchText',
        'authentication': 'genericCredentialType', 'genericAuthType': 'httpHeaderAuth', 'sendHeaders': True,
        'headerParameters': {'parameters': [{'name': 'X-Goog-FieldMask', 'value':
            'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.websiteUri,places.nationalPhoneNumber,places.businessStatus,places.googleMapsUri'}]},
        'sendBody': True, 'specifyBody': 'json', 'jsonBody': '={{ JSON.stringify($json.body) }}',
        'options': {'timeout': 30000},
    }, credentials={'httpHeaderAuth': {'name': 'Google Places API'}}),
    node('Filtern', 'n8n-nodes-base.code', 2, [660, 200], {'jsCode': mit('2-filtern.js')}),
    node('Treffer?', 'n8n-nodes-base.if', 2, [880, 200], {
        'conditions': {'options': {'caseSensitive': True, 'typeValidation': 'loose'}, 'combinator': 'and',
                       'conditions': [{'id': str(uuid.uuid4()), 'leftValue': '={{ !$json.leer }}', 'rightValue': True,
                                       'operator': {'type': 'boolean', 'operation': 'true', 'singleValue': True}}]},
        'options': {}}),
    text_laden('Startseite laden', [1100, 100], '={{ $json.website }}'),
    node('Impressum finden', 'n8n-nodes-base.code', 2, [1320, 100], {'jsCode': code('3-impressum-link.js')}),
    text_laden('Impressum laden', [1540, 100], '={{ $json.impressumUrl }}'),
    node('Claude-Auftrag', 'n8n-nodes-base.code', 2, [1760, 100], {'jsCode': code('4-claude.js')}),
    node('Claude prüft', 'n8n-nodes-base.httpRequest', 4.2, [1980, 100], {
        'method': 'POST', 'url': 'https://api.anthropic.com/v1/messages',
        'authentication': 'genericCredentialType', 'genericAuthType': 'httpHeaderAuth', 'sendHeaders': True,
        'headerParameters': {'parameters': [{'name': 'anthropic-version', 'value': '2026-10-21'},
                                            {'name': 'anthropic-beta', 'value': 'server-side-fallback-2026-07-01'}]},
        'sendBody': True, 'specifyBody': 'json', 'jsonBody': '={{ JSON.stringify($json.claude) }}',
        'options': {'timeout': 120000, 'response': {'response': {'fullResponse': True, 'neverError': True}}},
    }, credentials={'httpHeaderAuth': {'name': 'Anthropic API'}}),
    node('Nachricht bauen', 'n8n-nodes-base.code', 2, [2200, 100], {'jsCode': mit('5-telegram.js')}),
    node('Nichts gefunden', 'n8n-nodes-base.code', 2, [1100, 320], {'jsCode': einst + "\nreturn [{ json: { chatId: EINSTELLUNGEN.telegramChatId, text: '🔎 <b>Abora Lead-Scout</b>\\nHeute keine neuen passenden Betriebe gefunden.' } }];"}),
    node('An Telegram', 'n8n-nodes-base.telegram', 1.2, [2420, 200], {
        'resource': 'message', 'operation': 'sendMessage', 'chatId': '={{ $json.chatId }}', 'text': '={{ $json.text }}',
        'additionalFields': {'parse_mode': 'HTML', 'disable_web_page_preview': True, 'appendAttribution': False}},
        credentials={'telegramApi': {'name': 'Telegram Abora'}}),
]
kanten = [('Werktags 7:15', 'Suchauftrag', 0), ('Jetzt testen', 'Suchauftrag', 0), ('Suchauftrag', 'Google Maps suchen', 0),
          ('Google Maps suchen', 'Filtern', 0), ('Filtern', 'Treffer?', 0), ('Treffer?', 'Startseite laden', 0),
          ('Treffer?', 'Nichts gefunden', 1), ('Startseite laden', 'Impressum finden', 0), ('Impressum finden', 'Impressum laden', 0),
          ('Impressum laden', 'Claude-Auftrag', 0), ('Claude-Auftrag', 'Claude prüft', 0), ('Claude prüft', 'Nachricht bauen', 0),
          ('Nachricht bauen', 'An Telegram', 0), ('Nichts gefunden', 'An Telegram', 0)]
connections = {}
for a, b, i in kanten:
    ausg = connections.setdefault(a, {'main': [[], []] if a.endswith('?') else [[]]})['main']
    ausg[i].append({'node': b, 'type': 'main', 'index': 0})
wf = {'name': 'Abora Lead-Scout (Google Maps → Telegram)', 'nodes': nodes, 'connections': connections,
      'settings': {'executionOrder': 'v1', 'timezone': 'Europe/Berlin'}, 'active': False}
(hier / 'lead-scout-workflow.json').write_text(json.dumps(wf, ensure_ascii=False, indent=2), encoding='utf-8')
print('geschrieben')
