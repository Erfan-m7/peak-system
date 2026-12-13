#!/usr/bin/env python3
"""Build docs/peak-system-map.html from the research files.

Each file in docs/research/performance/*.txt holds JSON lines, one per link:
  {"from", "from_detail", "to", "sign", "effect", "population", "study",
   "grade", "limits", "finding", "cite", "url"}
followed by sections headed MYTHS, PANEL and GAPS. scripts/map/model.py says
how those lines become one map. Run: python3 scripts/map/build.py
"""
import json, re, sys, pathlib
from model import STATES, GOAL_NAMES, TO, FROM, DO, EXTRA, PANEL, MYTH_SKIP, MYTH_CITE, ACUTE, SIZE, APP, APP_AREA

ROOT = pathlib.Path(__file__).resolve().parents[2]
RES = ROOT / 'docs' / 'research' / 'performance'
HERE = pathlib.Path(__file__).resolve().parent
OUT = ROOT / 'docs' / 'peak-system-map.html'
APP_OUT = ROOT / 'frontend' / 'src' / 'peak' / 'research.js'
ORDER = ['nutrition', 'sleep-training', 'psychology-focus', 'drive-skill-people-environment', 'health-markers']

GROUPS = {
    'body': {'t': 'Body', 'c': '#64b5f6'},
    'mind': {'t': 'Mind', 'c': '#c792ea'},
    'exec': {'t': 'Execution', 'c': '#ffd166'},
    'world': {'t': 'Surroundings', 'c': '#a5d6a7'},
}
ELEMENTS = [
    ('sleep', 'Sleep & recovery', 'body'), ('food', 'Nutrition', 'body'), ('train', 'Training', 'body'),
    ('health', 'Health markers', 'body'), ('psych', 'Psychology', 'mind'), ('focus', 'Focus', 'mind'),
    ('drive', 'Drive', 'exec'), ('habits', 'Habits', 'exec'), ('skill', 'Skill', 'exec'),
    ('people', 'People', 'world'), ('env', 'Environment', 'world'),
]
GOAL_T = {'work': 'work performance', 'physical': 'physical performance', 'learning': 'learning', 'health': 'long-term health'}
RANK = {'strong': 3, 'moderate': 2, 'early': 1}


def slug(s):
    return GOAL_NAMES.get(s) or re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def grade(g):
    g = (g or '').lower()
    return 'strong' if g.startswith('strong') else 'moderate' if g.startswith('mod') else 'early'


def sections(text):
    links, sec, cur = [], {}, None
    for raw in text.splitlines():
        line = raw.strip()
        if not line: continue
        if re.match(r'^#*\s*(MYTHS|PANEL|GAPS):?\s*$', line):
            cur = line.strip('#: '); sec[cur] = []; continue
        if cur: sec[cur].append(line)
        elif line.startswith('{'): links.append(json.loads(line))
    return links, sec


def myth(line):
    m = re.match(r'^[-*]\s*["“](.+?)["”]\s*:?\s*(.*)$', line)
    if not m: return None
    claim, rest = m.group(1), m.group(2).replace('et al.', 'et al§')
    url = re.search(r'https?://[^\s,;)]+', rest)
    cite = ''
    src = re.search(r'\s*Sources?:\s*(.+)$', rest)
    par = re.search(r'\s*\(([^()]*\d{4}[^()]*)\)\.?\s*$', rest)
    dash = re.search(r'\.\s+([^.]*?\d{4}[^—]*?)\s+—\s+https?://.*$', rest)
    if src:
        cite = re.split(r'\s*\(https?://|\s*\(NOT', src.group(1))[0]
        rest = rest[:src.start()]
    elif dash:
        cite = dash.group(1); rest = rest[:dash.start() + 1]
    elif par:
        cite = re.sub(r',?\s*https?://\S+', '', par.group(1)); rest = rest[:par.start()]
    rest = re.sub(r'\s*\(https?://[^)]*\)', '', rest)
    rest = re.sub(r'\s*https?://\S+', '', rest).strip(' ;')
    cite = re.sub(r'\s*[;—]\s+.*$', '', cite).strip(' .;').replace('et al§', 'et al.')
    rest = rest.replace('et al§', 'et al.')
    return {'claim': claim, 't': rest[:1].upper() + rest[1:], 'cite': cite, 'url': url.group(0) if url else ''}


def main():
    files = {f.stem: f for f in RES.glob('*.txt')}
    raw, myths = [], []
    for stem in ORDER:
        ls, sec = sections(files[stem].read_text())
        raw += ls
        for line in sec.get('MYTHS', []):
            m = myth(line)
            if not m and not line.startswith('- Ego'):
                print('myth not parsed:', line[:70], file=sys.stderr)
            elif m and not any(m['claim'].startswith(s) for s in MYTH_SKIP):
                m['cite'] = next((c for k, c in MYTH_CITE.items() if m['claim'].startswith(k)), m['cite'])
                myths.append(m)

    def resolve(table, key):
        if key not in table: sys.exit(f'no mapping for {key!r}')
        v = table[key]
        return (None, False) if v == '-' else (v.lstrip('!'), v.startswith('!'))

    do_el = {name: el for el, items in DO.items() for name in items}
    known = set(STATES) | set(GOAL_NAMES) | set(do_el)
    links, first_detail = [], {}
    for l in raw:
        if str(l.get('effect', '')).upper().startswith('NULL'): continue
        a, fa = resolve(FROM, l['from'])
        b, fb = resolve(TO, l['to'])
        if not a or not b: continue
        if a in ACUTE and b in ('Strength', 'Aerobic fitness', 'Muscle mass'): b = 'Physical'
        for x in (a, b):
            if x not in known: sys.exit(f'{x!r} is not a state, goal or behaviour in model.py')
        first_detail.setdefault(a, l.get('from_detail', ''))
        neg = str(l.get('sign', '+')).strip().startswith('-')
        links.append({'a': a, 'b': b, 'up': (not neg) != (fa != fb), 'grade': grade(l.get('grade')), 'kind': 'evidence',
                      't': l.get('finding', ''), 'effect': l.get('effect', ''), 'pop': l.get('population', ''),
                      'study': l.get('study', ''), 'limits': l.get('limits', ''), 'cite': l.get('cite', ''), 'url': l.get('url', '')})
    for e in EXTRA:
        x = {'up': True, 'grade': 'moderate', 'kind': 'evidence', 't': '', 'effect': '', 'pop': '',
             'study': '', 'limits': '', 'cite': '', 'url': '', **e}
        if x['kind'] != 'evidence': x['grade'] = x['kind']
        links.append(x)

    # one link per pair and direction: the best graded, then the one with an effect size
    # the others for that pair are kept as further studies, shown on tap
    best, same = {}, {}
    score = lambda e: (bool(e.get('primary')), RANK.get(e['grade'], 0), bool(e['effect']))
    for e in links:
        k = (e['a'], e['b'], e['up'])
        same.setdefault(k, []).append(e)
        if k not in best or score(e) > score(best[k]): best[k] = e
    for k, e in best.items():
        seen = {e['cite']}
        e['also'] = []
        for o in same[k]:
            if o is e or o['cite'] in seen: continue
            seen.add(o['cite'])
            e['also'].append({x: o[x] for x in ('t', 'effect', 'grade', 'limits', 'cite', 'url')})
    bad = {s for s, m in STATES.items() if m.get('bad')}
    L = []
    for e in best.values():
        e = dict(e)
        e.pop('primary', None)
        up = e.pop('up')
        e['help'] = up != (e['b'] in bad)
        e['up'] = up
        e['size'] = SIZE.get((e['a'], e['b']), '')
        e['verb'] = 'is part of' if e['kind'] == 'part' else ('helps' if e['help'] else 'hurts') if e['b'] in GOAL_NAMES else 'raises' if up else 'lowers'
        e['a'], e['b'] = slug(e['a']), slug(e['b'])
        L.append(e)
    used = {x for e in L for x in (e['a'], e['b'])}
    N = []
    for name, el in do_el.items():
        if slug(name) not in used: print('behaviour with no links:', name, file=sys.stderr); continue
        N.append({'id': slug(name), 's': name, 'layer': 'do', 'el': el, 'd': DO[el][name] or first_detail.get(name, '')})
    for name, m in STATES.items():
        if slug(name) in used: N.append({'id': slug(name), 's': name, 'layer': 'how', 'el': m['el'], 'd': m['d'], 'bad': bool(m.get('bad'))})
    for name, g in GOAL_NAMES.items():
        N.append({'id': g, 's': name, 'layer': 'goal', 'el': '', 'd': ''})
    layer = {n['id']: n['layer'] for n in N}
    for e in L:
        if layer[e['a']] == 'goal' or layer[e['b']] == 'do': sys.exit(f'link points the wrong way: {e["a"]} -> {e["b"]}')

    data = {'groups': GROUPS, 'elements': [{'id': i, 't': t, 'g': g} for i, t, g in ELEMENTS],
            'nodes': N, 'goals': list(GOAL_T), 'goalT': GOAL_T, 'links': L, 'myths': myths, 'panel': PANEL}
    html = (HERE / 'template.html').read_text().replace('/*__DATA__*/null', json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    OUT.write_text(html)
    n_do = sum(n['layer'] == 'do' for n in N)
    APP_OUT.write_text('// Built by scripts/map/build.py from docs/research/performance: do not edit by hand.\n'
                       'export default ' + json.dumps(app_data(N, L, myths), ensure_ascii=False, indent=1) + '\n')
    print(f'{n_do} behaviours, {len(N) - n_do - 4} states, {len(L)} links, {len(myths)} myths -> {OUT.relative_to(ROOT)}')


def app_data(N, L, myths):
    """The same map for the app (frontend/src/peak/lifemodel.js): short ids it can store, short
    labels for its map, the page each node opens, and sources keyed for its link lists."""
    name = {n['id']: n['s'] for n in N}
    ids = {}
    for n in N:
        app = APP.get(n['s']) or (GOAL_NAMES.get(n['s']), n['s']) if n['layer'] == 'goal' else APP.get(n['s'])
        if not app: sys.exit(f'no app id for {n["s"]!r} in model.py APP')
        ids[n['id']] = app
    if len({a for a, _ in ids.values()}) != len(ids): sys.exit('two nodes share an app id')
    layer = {'do': 'do', 'how': 'feel', 'goal': 'life'}
    nodes = []
    for n in N:
        i, s = ids[n['id']]
        area = APP_AREA.get(i) or ('health' if i == 'health' else APP_AREA[n['el']])
        x = {'id': i, 'layer': layer[n['layer']], 's': s, 't': n['s'], 'el': n['el'], 'area': area, 'd': n['d']}
        if n.get('bad'): x['bad'] = True
        nodes.append(x)
    sources, edges = {}, []
    def key(cite, url):
        # the first author's surname and the year: "Van Dongen et al. 2003" -> vandongen2003
        name = re.split(r' et al|,| &| and |\(|\d', cite)[0]
        year = re.search(r'(19|20)\d\d', cite)
        k = re.sub(r'[^a-z]', '', name.lower()) + (year.group(0) if year else '')
        k = re.sub('[^a-z0-9]', '', k.replace('ä', 'a').replace('ö', 'o').replace('é', 'e').replace('ü', 'u'))
        base, j = k, 2
        while k in sources and sources[k]['cite'] != cite: k, j = f'{base}{chr(96 + j)}', j + 1
        sources[k] = {'cite': cite, 'url': url}
        return k
    sure = {'strong': 'strong', 'moderate': 'moderate', 'early': 'emerging', 'part': 'part', 'reasoned': 'reasoned'}
    for e in L:
        x = {'a': ids[e['a']][0], 'b': ids[e['b']][0], 'sign': 1 if e['up'] else -1, 'sure': sure[e['grade']], 'size': e['size'] or None,
             'src': [key(e['cite'], e['url'])] if e['cite'] else [], 't': e['t'], 'verb': e['verb']}
        for f in ('effect', 'pop', 'study', 'limits'):
            if e.get(f): x[f] = e[f]
        if e.get('also'): x['also'] = [{'t': o['t'], 'effect': o['effect'], 'sure': sure[o['grade']], 'src': key(o['cite'], o['url'])} for o in e['also'] if o['cite']]
        edges.append(x)
    els = [{'id': i, 't': t, 'g': g} for i, t, g in ELEMENTS]
    return {'groups': GROUPS, 'elements': els, 'nodes': nodes, 'edges': edges, 'sources': sources, 'myths': myths, 'panel': PANEL}


if __name__ == '__main__':
    main()
