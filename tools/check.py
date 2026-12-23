"""Checks the link files and the plans.

  python3 tools/check.py          the format of every row and start line, topic names, and that the plans and the README are up to date
  python3 tools/check.py --open   also requests every link and certification page, and lists the ones that fail
"""
import concurrent.futures, json, sys, urllib.error, urllib.request
from collections import Counter
from datetime import date

import plans
from links import PRICE, ROOT, ROW, START, TIME, TYPES, file_of

data = json.loads((ROOT / 'topics.json').read_text(encoding='utf8'))
names = {a['id']: [t['name'] for t in data['topics'] if t['area'] == a['id']] for a in data['areas']}
bad, links, starts = [], [], []
for area, topics in names.items():
    f = file_of(area)
    if not f.exists():
        bad.append(f'links/{area}.md is missing')
        continue
    seen, topic = [], None
    for n, line in enumerate(f.read_text(encoding='utf8').splitlines(), 1):
        at = f'links/{area}.md line {n}'
        if line.startswith('## '):
            topic = line[3:].strip()
            seen.append(topic)
            if topic not in topics:
                bad.append(f'{at}: "{topic}" is not a topic in this area')
        elif line.startswith('| ['):
            m = ROW.match(line)
            if not m:
                bad.append(f'{at}: a row looks like | [Title](https://…) | From | Type | Price | Time |')
                continue
            title, url, who, kind, price, time = m.groups()
            if kind not in TYPES:
                bad.append(f'{at}: type "{kind}" is not one of {", ".join(sorted(TYPES))}')
            if not PRICE.match(price):
                bad.append(f'{at}: price "{price}" should be Free, Free account, Free to audit, or like $40, From $40, £30, $17/month')
            if not TIME.match(time):
                bad.append(f'{at}: time "{time}" should be like 45 min, 2 h, 2 h 30 min, ~4 h, or as needed')
            links.append((topic, url, title, price, at))
        elif 'start with this' in line.lower():
            m = START.match(line)
            if not m:
                bad.append(f'{at}: a start line looks like **Start with this:** [Title](https://…). Why, in one sentence.')
                continue
            starts.append((topic, *m.groups(), at))
    bad += [f'links/{area}.md: no heading for "{t}"' for t in topics if t not in seen]
bad += [f'{topic} lists {url} twice' for (topic, url), c in Counter((x[0], x[1]) for x in links).items() if c > 1]
bad += [f'{topic} has {c} start lines' for topic, c in Counter(s[0] for s in starts).items() if c > 1]
for topic, title, url, why, at in starts:
    row = next((x for x in links if x[0] == topic and x[1] == url), None)
    if not row:
        bad.append(f'{at}: the start link is not in the table for "{topic}"')
        continue
    if row[2] != title:
        bad.append(f'{at}: the table calls this link "{row[2]}"')
    if not row[3].startswith('Free') and any(x[0] == topic and x[3].startswith('Free') for x in links):
        bad.append(f'{at}: this start link costs money, and "{topic}" has free ones')
    if not why.endswith('.') or len(why) > 140 or len(why.split()) < 3:
        bad.append(f'{at}: the reason should be one short sentence, 140 characters at most, with a full stop')
if not bad:
    bad += plans.problems()
    readme = (ROOT / 'README.md').read_text(encoding='utf8')
    areas = (ROOT / 'links' / 'README.md').read_text(encoding='utf8')
    bad += [f'links/README.md does not link to {area}.md' for area in names if f']({area}.md)' not in areas]
    count = next(x for x in (ROOT / 'tools' / 'demand.txt').read_text(encoding='utf8').splitlines() if x.startswith('Every job'))
    read, _, none = (int(x) for x in count.split('|')[1:4])
    day = date.fromisoformat(data['counted'])
    says = f"{len(data['topics'])} topics", f"{len(data['jobs'])} jobs", f'{none / read:.0%} of the {read:,} job ads counted on {day:%B} {day.day}, {day.year}'
    bad += [f'README.md should say "{x}"' for x in says if x not in readme]

free = sum(x[3].startswith('Free') for x in links)
print(f'{len(links)} links, {free} free, for {len({x[0] for x in links})} of {sum(map(len, names.values()))} topics. {len(starts)} topics have a start link.')

if '--open' in sys.argv:
    where = {}
    for _, url, _, _, at in links:
        where.setdefault(url, at)
    for c in data['certs']:
        where.setdefault(c['url'], f"tools/certs.txt, {c['name']}")

    def visit(url):
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (link check)', 'Accept': '*/*'})
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                return url, r.status
        except urllib.error.HTTPError as e:
            return url, e.code
        except Exception as e:
            return url, type(e).__name__

    with concurrent.futures.ThreadPoolExecutor(8) as pool:
        for url, got in pool.map(visit, where):
            if got in (404, 410) or not isinstance(got, int):
                bad.append(f'{where[url]}: {url} gave {got}')
            elif got >= 400:
                print(f'look by hand, the site answered {got}: {url}')   # some sites refuse scripts

print('\n'.join(bad) if bad else 'No problems found')
sys.exit(bool(bad))
