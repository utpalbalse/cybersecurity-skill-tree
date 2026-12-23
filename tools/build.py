"""Builds topics.json from topics.txt, jobs.txt, certs.txt and demand.txt, then the plans.

Run it after changing a topic, an area, a job or a certification:  python3 tools/build.py
Changing links needs no build. The page reads links/*.md directly.
"""
import json, math, random, re, sys
from pathlib import Path

import plans

HERE = Path(__file__).parent
ROOT = HERE.parent
GROUPS = ('start', 'defend', 'govern', 'attack', 'build', 'devices')


def rows(name):
    for n, line in enumerate((HERE / name).read_text(encoding='utf8').splitlines(), 1):
        if line.strip() and not line.startswith('#'):
            yield n, line


areas, T, bad = [], {}, []
for n, line in rows('topics.txt'):
    if line.startswith('@'):
        p = [x.strip() for x in line[1:].split('|')]
        if len(p) != 4 or p[2] not in GROUPS:
            sys.exit(f'topics.txt line {n}: an area needs an id, a name, a group and a description')
        areas.append(dict(zip(('id', 'name', 'group', 'about'), p)))
        continue
    p = [x.strip() for x in line.split('|')]
    if len(p) != 5 or p[2] not in '123':
        bad.append(f'topics.txt line {n}: a topic needs an id, a name, a level, the topics before it, and what it covers')
        continue
    if p[0] in T:
        bad.append(f'topics.txt line {n}: the id {p[0]} is used twice')
    T[p[0]] = dict(id=p[0], name=p[1], area=areas[-1]['id'], level=int(p[2]), needs=p[3].split(), about=p[4])
order = [a['id'] for a in areas]
for i, t in T.items():
    if i in order:
        bad.append(f'{i} is both a topic and an area')
    bad += [f'{i} needs {n}, which does not exist' for n in t['needs'] if n not in T]
if bad:
    sys.exit('\n'.join(bad))


def above(i, seen=None):
    """Every topic that comes before this one."""
    seen = set() if seen is None else seen
    for n in T[i]['needs']:
        if n not in seen:
            seen.add(n)
            above(n, seen)
    return seen


UP = {i: above(i) for i in T}
start = [a['id'] for a in areas if a['group'] == 'start']
for i, t in T.items():
    if i in UP[i]:
        bad.append(f'{i} ends up needing itself')
    for n in t['needs']:
        if any(n in UP[m] for m in t['needs'] if m != n):
            bad.append(f'{i} does not need to list {n}, because another topic it needs already covers it')
        if T[n]['level'] > t['level']:
            bad.append(f"{i} is level {t['level']} but needs {n}, which is level {T[n]['level']}")
        if t['area'] in start and T[n]['area'] not in start:
            bad.append(f'{i} is in a starting area but needs {n}, which is not')
if bad:
    sys.exit('\n'.join(bad))


def col(i):
    """Column inside the area: one more than the deepest topic it needs there."""
    t = T[i]
    if 'col' not in t:
        t['col'] = 1 + max([col(n) for n in t['needs'] if T[n]['area'] == t['area']] or [0])
    return t['col']


bad = [f'{i} is {col(i)} steps deep in its area, and three is the most that fits' for i in T if col(i) > 3]
if bad:
    sys.exit('\n'.join(bad))

# Rows: swap topics up and down in each area until the lines are short and rarely cross
random.seed(7)
for a in order:
    ids = [i for i in T if T[i]['area'] == a]
    cols = {c: [i for i in ids if T[i]['col'] == c] for c in (1, 2, 3)}
    R = max(len(v) for v in cols.values())
    E = [(n, i) for i in ids for n in T[i]['needs'] if T[n]['area'] == a]
    slot = {}
    for c, v in cols.items():
        k = (R - len(v)) // 2
        slot[c] = [None] * k + v + [None] * (R - len(v) - k)

    def cost():
        row = {i: r for c in slot for r, i in enumerate(slot[c]) if i}
        s = 0
        for n, i in E:
            s += abs(row[n] - row[i]) ** 1.3
            if T[i]['col'] - T[n]['col'] == 2 and slot[2][row[n]] and slot[2][row[i]]:
                s += 1.5
        for x in range(len(E)):
            for y in range(x):
                (p, q), (u, v) = E[x], E[y]
                if T[p]['col'] == T[u]['col'] and T[q]['col'] == T[v]['col'] and (row[p] - row[u]) * (row[q] - row[v]) < 0:
                    s += 2.2
        for c in slot:
            rr = [r for r, i in enumerate(slot[c]) if i]
            if rr:
                s += .15 * (rr[-1] - rr[0] + 1 - len(rr)) + .05 * abs(sum(rr) / len(rr) - (R - 1) / 2)
        return s

    best = cur = cost()
    keep = {c: v[:] for c, v in slot.items()}
    for step in range(9000 if R > 1 else 0):
        c = random.choice((1, 2, 3))
        x, y = random.sample(range(R), 2)
        slot[c][x], slot[c][y] = slot[c][y], slot[c][x]
        new, temp = cost(), 3 * (1 - step / 9000) + .02
        if new <= cur or random.random() < math.exp((cur - new) / temp):
            cur = new
            if cur < best - 1e-9:
                best, keep = cur, {k: v[:] for k, v in slot.items()}
        else:
            slot[c][x], slot[c][y] = slot[c][y], slot[c][x]
    for c in keep:
        for r, i in enumerate(keep[c]):
            if i:
                T[i]['row'] = r + 1



def steps(ends):
    """The topics on the way to a job, in the order to learn them: by level, then one area at a time."""
    todo, out = set(ends).union(*(UP[e] for e in ends)), []
    for level in (1, 2, 3):
        left = {i for i in todo if T[i]['level'] == level}
        while left:
            ready = []
            for a in order:   # what this area allows now, one topic opening the next
                mine, got = [i for i in T if i in left and T[i]['area'] == a], []
                while True:
                    i = next((i for i in mine if i not in got and all(n in out or n in got for n in T[i]['needs'])), None)
                    if i is None:
                        break
                    got.append(i)
                if got:
                    ready.append((len(got) < len(mine), got))
            got = min(ready, key=lambda r: r[0])[1]   # the first area that can be finished in one go, if there is one
            out += got
            left -= set(got)
    return out


# Certifications: what each exam covers, and how many job ads name it
def note(name):
    """Splits a name from the note in square brackets behind it."""
    return re.fullmatch(r'(.+?)(?: \[(.+)\])?', name).groups()


certs, now = {}, None
for n, line in rows('certs.txt'):
    if line.startswith('@'):
        p = [x.strip() for x in line[1:].split('|')]
        if len(p) != 8 or not all(p) or not p[3].startswith('https://'):
            sys.exit(f'certs.txt line {n}: a certification needs an id, a name, who runs it, a link, a price, a study time, what keeping it costs, and the experience it asks for')
        if p[0] in certs:
            bad.append(f'certs.txt line {n}: the id {p[0]} is used twice')
        name, more = note(p[1])
        now = certs[p[0]] = dict(zip(('id', 'name', 'by', 'url', 'price', 'time', 'keep', 'years'), ['cert-' + p[0], name] + p[2:]), topics=[], **{'note': more} if more else {})
    else:
        if now is None:
            sys.exit(f'certs.txt line {n}: these topics belong to no certification')
        for i in line.split():
            if i not in T or i in now['topics']:
                bad.append(f'certs.txt line {n}: ' + (f'{i} is listed twice for {now["name"]}' if i in T else f'there is no topic called {i}'))
            now['topics'].append(i)
bad += [f'certs.txt: {c["name"]} has no topics' for c in certs.values() if not c['topics']]

FEW = 20   # with fewer ads than this, a job gets no percentages
ALL = 'Every job'
ads, counted = {}, ''
for n, line in rows('demand.txt'):
    if line.startswith('counted '):
        counted = line.split()[1]
        continue
    p = [x.strip() for x in line.split('|')]
    names = [re.match(r'(.+) (\d+)$', x.strip()) for x in re.split(r',(?![^\[]*\])', p[4]) if x.strip()] if len(p) == 5 else [None]
    if not all(names) or not all(x.isdigit() for x in p[1:4]) or max(int(x) for x in p[2:4] + [m[2] for m in names]) > int(p[1]):
        sys.exit(f'demand.txt line {n}: a job needs its name, the ads read, the companies, the ads that name none, and certifications with a number, such as CISSP 11')
    if p[0] in ads:
        bad.append(f'demand.txt line {n}: {p[0]} is there twice')
    ads[p[0]] = dict(read=int(p[1]), companies=int(p[2]), none=int(p[3]), names={note(m[1]): int(m[2]) for m in names})
if not re.fullmatch(r'\d{4}-\d\d-\d\d', counted) or ALL not in ads:
    sys.exit(f'demand.txt needs a line with the date, such as: counted 2026-12-22, and a line for "{ALL}"')
total = ads.pop(ALL)
for c in certs.values():
    c['ads'] = total['names'].get((c['name'], None), 0)

jobs = []
for n, line in rows('jobs.txt'):
    name, ends, *picks = [x.strip() for x in line.split('|')]
    picks = [re.fullmatch(r'([^*+~]+)([*+~]*)', x).groups() for x in (picks[0].split() if picks else [])]
    ends = ends.split() + ['explain']   # every job asks people to explain risk
    wrong = [f'jobs.txt line {n}: there is no topic called {e}' for e in ends if e not in T]
    wrong += [f'jobs.txt line {n}: there is no certification called {c} in certs.txt' for c, _ in picks if c not in certs]
    wrong += [f'demand.txt has no line for {name}'] * (name not in ads)
    bad += wrong
    if wrong:
        continue
    ends = [e for e in ends if not any(e in UP[o] for o in ends)]
    ends.sort(key=lambda e: e == 'explain', reverse=True)
    job = dict(id='job-' + re.sub(r'[^a-z]+', '-', name.lower()).strip('-'), name=name, ends=ends, steps=steps(ends))
    mine = ads.pop(name)
    read = mine['read']
    named = {k[0]: v for k, v in mine['names'].items()}
    bad += [f'demand.txt: {v} ads for {name} name {k[0]}, but the line "{ALL}" has fewer' for k, v in mine['names'].items() if v > max(1, total['names'].get(k, 0))]
    if len({c for c, _ in picks}) < len(picks) or sum('*' in m for _, m in picks) > 1:
        bad.append(f'jobs.txt line {n}: a certification is there twice, or more than one has a *')
    for c, marks in picks:
        cert, on = certs[c], len(set(certs[c]['topics']) & set(job['steps']))
        if named.get(cert['name'], 0) / read < .045 and not set(marks) & {'+', '~'}:   # 5%, rounded
            bad.append(f"jobs.txt line {n}: less than 5% of the ads for {name} name {cert['name']} (demand.txt). It needs a + or a ~, or it has to go")
        if not on or '~' in marks and on * 3 < len(job['steps']):
            bad.append(f"jobs.txt line {n}: {cert['name']} covers only {on} of the {len(job['steps'])} steps for {name}")
    order_of = list(certs)
    picks.sort(key=lambda p: (-named.get(certs[p[0]]['name'], 0), '+' not in p[1], '*' not in p[1], order_of.index(p[0])))
    job['certs'] = [[certs[c]['id'], marks, named.pop(certs[c]['name'], 0)] for c, marks in picks]
    notes = {k[0]: k[1] for k in mine['names'] if k[1]} | {c['name']: c['note'] for c in certs.values() if 'note' in c}
    job['ads'] = dict(read=read, companies=mine['companies'], none=mine['none'], few=read < FEW,
                      rest=[[k, v] + ([notes[k]] if k in notes else []) for k, v in named.items() if read < FEW or v * 50 >= read])
    jobs.append(job)
bad = bad or [f'demand.txt: there is no job called {name}' for name in ads]
used = {c[0] for j in jobs for c in j['certs']}
bad = bad or [f"certs.txt: no plan lists {c['name']}, so nobody would see it in one" for c in certs.values() if c['id'] not in used]
if bad:
    sys.exit('\n'.join(bad))

keys = ('id', 'name', 'area', 'level', 'col', 'row', 'needs', 'about')
block = lambda items: '[\n' + ',\n'.join('  ' + json.dumps(x, ensure_ascii=False) for x in items) + '\n ]'
(ROOT / 'topics.json').write_text('{\n "areas": ' + block(areas) + ',\n "topics": ' + block([{k: t[k] for k in keys} for t in T.values()]) + ',\n "jobs": ' + block(jobs) + f',\n "counted": "{counted}",\n "adsRead": {total["read"]},\n "certs": ' + block(certs.values()) + '\n}\n', encoding='utf8')
print(f'topics.json: {len(T)} topics, {len(areas)} areas, {len(jobs)} jobs, {len(certs)} certifications')
plans.main()
