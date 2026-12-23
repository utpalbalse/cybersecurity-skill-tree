"""Adds links to the map and picks the one to start with. It asks for each detail, then puts it in the right place.

  python3 tools/add.py                         goes through the topics that have no links yet,
                                               in the order that completes job plans soonest
  python3 tools/add.py "Topic name"            adds to one topic
  python3 tools/add.py --start                 goes through the topics that have no start link yet
  python3 tools/add.py --start "Job name"      goes through the ones that are missing in the plan for that job
  python3 tools/add.py --start "Topic name"    picks or changes the start link of one topic
"""
import difflib, html, json, re, subprocess, sys, urllib.request
from collections import Counter, defaultdict
from urllib.parse import urlsplit

import plans
from links import PRICE, ROOT, ROW, START, TYPES, file_of, minutes, read

data = json.loads((ROOT / 'topics.json').read_text(encoding='utf8'))
topics = {t['id']: t for t in data['topics']}
areas = {a['id']: a['name'] for a in data['areas']}


# The map as it stands

def all_rows():
    """Gives (area, topic name, (title, link, from, type, price, time)) for every row."""
    for area in areas:
        for name, here in read(area).items():
            for row in here['rows']:
                yield area, name, row


def soonest(empty, routes):
    """Orders topics so that the job plans with the fewest gaps are completed first."""
    place, order = list(topics), []
    gaps = [route & empty for route in routes]
    while any(gaps):
        nearest = min(filter(None, gaps), key=len)
        order += sorted(nearest, key=lambda t: (-sum(t in g for g in gaps), place.index(t)))
        gaps = [g - nearest for g in gaps]
    return order + [t for t in place if t in empty and t not in order]


def sort_key(row):
    """Free first, then shortest first. References and tools have no time, so they come last."""
    return not row[4].startswith('Free'), minutes(row[5]) or 10**6


def open_at(topic):
    """The file, its lines, and the line with the topic's heading."""
    file = file_of(topic['area'])
    lines = file.read_text(encoding='utf8').split('\n')
    return file, lines, [line.strip() for line in lines].index(f"## {topic['name']}")


def save(topic, row):
    file, lines, at = open_at(topic)
    while not lines[at].startswith('| ---'):
        at += 1
    at += 1
    while at < len(lines) and ROW.match(lines[at]) and sort_key(ROW.match(lines[at]).groups()) <= sort_key(row):
        at += 1
    lines.insert(at, '| [{}]({}) | {} | {} | {} | {} |'.format(*row))
    file.write_text('\n'.join(lines), encoding='utf8')


def save_start(topic, row, why):
    file, lines, at = open_at(topic)
    line = f'**Start with this:** [{row[0]}]({row[1]}). {why}'
    while not lines[at].startswith('| ') and not START.match(lines[at]):
        at += 1
    if START.match(lines[at]):
        lines[at] = line
    else:
        lines[at:at] = [line, '']
    file.write_text('\n'.join(lines), encoding='utf8')


# What the page says about itself

def fetch(url):
    """The page's HTML, or nothing if the site refuses or the link is a PDF or other file."""
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (link check)', 'Accept': 'text/html,*/*'})
        with urllib.request.urlopen(req, timeout=15) as r:
            if 'html' in r.headers.get('content-type', ''):
                return r.read(3_000_000).decode(r.headers.get_content_charset() or 'utf8', 'replace')
    except Exception as e:
        print(f'    The page did not open here ({getattr(e, "code", None) or type(e).__name__}). Check it in your browser.')
    return ''


def plain(text):
    """One line of text that fits in a table cell."""
    text = ''.join(c for c in ' '.join(text.split()) if c.isprintable())
    return text.replace('|', '-').replace('[', '(').replace(']', ')')


def guess_title_and_from(url, page, makers):
    m = re.search(r'<title[^>]*>(.*?)</title>', page, re.I | re.S)
    title = plain(html.unescape(m[1])) if m else ''
    m = re.search(r'<meta[^>]+og:site_name[^>]+content=(["\'])(.*?)\1', page, re.I | re.S)
    site = plain(html.unescape(m[2])) if m else ''
    host = urlsplit(url).hostname or ''
    who, names = site, makers.get(host)
    if names:   # the name this map already uses, unless the site hosts many people's work, as YouTube does
        name, times = names.most_common(1)[0]
        who = name if times > sum(names.values()) / 2 else ''
    for name in filter(None, (who, site, host.split('.')[-2:][0])):   # "Subnets - Example Site" becomes "Subnets"
        title = re.sub(r'\s+[-–—·:]\s+' + re.escape(name) + '$', '', title, flags=re.I)
    return title, who


def guess_reading_time(page):
    text = re.sub(r'<(script|style|nav|header|footer)\b.*?</\1>|<[^>]+>', ' ', page, flags=re.I | re.S)
    m = round(len(text.split()) / 230)
    if m < 2:
        return ''
    return f'~{m if m <= 10 else 5 * round(m / 5) if m < 60 else 10 * round(m / 10)}'


# What people type

def as_text(text):
    return None if re.match('https?://', text) else plain(text)   # a second link pasted by mistake


def as_time(text):
    if text.lower() == 'as needed':
        return 'as needed'
    h, m = divmod(minutes(text) or 0, 60)
    parts = ([f'{h} h'] if h else []) + ([f'{m} min'] if m else [])
    return ('~' if text.startswith('~') else '') + ' '.join(parts) if parts else None


def as_type(text):
    return next((t for t in TYPES if text and t.lower().startswith(text.lower())), None)


def as_price(text):
    words = {'free': 'Free', 'account': 'Free account', 'free account': 'Free account', 'audit': 'Free to audit', 'free to audit': 'Free to audit'}
    text = words.get(text.lower(), text[:1].upper() + text[1:])
    return text if PRICE.match(text) else None


def as_why(text):
    text = plain(text)
    text += '' if text.endswith('.') or not text else '.'
    return text if len(text.split()) > 2 and len(text) <= 140 else None


def ask(label, default, check, hint):
    while True:
        value = check(input(f'  {label} [{default}]: ' if default else f'  {label}: ').strip() or default)
        if value:
            return value
        print(f'    {hint}')


def ask_details(url, known, makers):
    if url in known:   # already used for another topic, so offer the same details
        title, _, who, kind, price, time = known[url]
        page = ''
    else:
        page = fetch(url)
        title, who = guess_title_and_from(url, page, makers)
        kind, price, time = '', 'Free', ''
    title = ask('Title', title, as_text, 'Type the title.')
    who = ask('From', who, as_text, 'Type who made it.')
    kind = ask('Type', kind, as_type, 'Type one of ' + ', '.join(TYPES).lower() + '. The first letter is enough.')
    price = ask('Price', price, as_price, 'Type free, account (free with sign-up), audit (free without the certificate), or a price such as $40, From $40, £30 or $17/month.')
    if not time:
        time = 'as needed' if kind in ('Reference', 'Tool') else guess_reading_time(page) if kind == 'Article' else ''
    time = ask('Time', as_time(time) if time else '', as_time, 'Type a time such as 45, 2h, 2h30 or ~4h (~ marks an estimate), or as needed.')
    return title, url, who, kind, price, time


def find(name, jobs=()):
    """The topics with this name, or a hint."""
    wanted = name.lower()
    found = [i for i, t in topics.items() if t['name'].lower() == wanted]
    if not found:
        names = {n.lower(): n for n in [t['name'] for t in topics.values()] + list(jobs)}
        near = [n for n in names if wanted in n] or difflib.get_close_matches(wanted, names, 5)
        sys.exit(f"There is no topic{' or job' if jobs else ''} with that name." + (' Did you mean ' + ' or '.join(f'"{names[n]}"' for n in near[:5]) + '?' if near else ''))
    return found


def go_through(queue, routes, step):
    """Shows each topic and calls step until it asks to stop. Gives the number of things saved."""
    saved = 0
    try:
        for n, i in enumerate(queue, 1):
            topic, jobs = topics[i], sum(i in route for route in routes)
            print(f"\n{f'{n} of {len(queue)}: ' if len(queue) > 1 else ''}{topic['name']} ({areas[topic['area']]}"
                  + (f", needed for {jobs} job{'s' if jobs > 1 else ''}" if jobs else '') + ')')
            print(topic['about'] + '.')
            for done in step(topic):
                if done == 'stop':
                    return saved
                saved += 1
                print('    Saved.')
    except (KeyboardInterrupt, EOFError):
        print()
    return saved


def add_links(known, makers, have):
    def step(topic):
        mine = have[topic['area'], topic['name']]
        while True:
            url = input('  Link: ').strip().replace('(', '%28').replace(')', '%29')
            if not url:
                return
            if url.lower() == 'q':
                yield 'stop'
            elif not re.match(r'https?://[^\s|]+$', url):
                print('    A link starts with https:// and has no spaces.')
            elif url in mine:
                print('    This topic already has that link.')
            else:
                row = ask_details(url, known, makers)
                save(topic, row)
                known[url] = row
                makers[urlsplit(url).hostname][row[2]] += 1
                mine.add(url)
                yield 'saved'
    return step


def pick_start(topic):
    here = read(topic['area'])[topic['name']]
    rows, free = here['rows'], any(row[4].startswith('Free') for row in here['rows'])
    for n, row in enumerate(rows, 1):
        print(f"  {n}. {row[0]} ({', '.join(row[2:])})" + (', the start link now' if here['start'] and here['start'][1] == row[1] else ''))
    while rows:
        text = input('  Start with number: ').strip()
        if not text:
            return
        if text.lower() == 'q':
            yield 'stop'
        elif not text.isdigit() or not 1 <= int(text) <= len(rows):
            print(f'    Type a number from 1 to {len(rows)}.')
        elif free and not rows[int(text) - 1][4].startswith('Free'):
            print('    That one costs money, and this topic has free links. Pick a free one.')
        else:
            row = rows[int(text) - 1]
            print(f'  {row[1]}')
            save_start(topic, row, ask('Why start here', '', as_why, 'Say what it covers in one short sentence, 140 characters at most.'))
            yield 'saved'
            return


def main():
    words = sys.argv[1:]
    start = '--start' in words
    wanted = ' '.join(w for w in words if w != '--start').strip()
    routes = [set(job['steps']) for job in data['jobs']]

    if start:
        gaps = {i for i, t in topics.items() if not read(t['area'])[t['name']]['start']}
        job = next((j for j in data['jobs'] if j['name'].lower() == wanted.lower()), None)
        queue = [i for i in job['steps'] if i in gaps] if job else find(wanted, [j['name'] for j in data['jobs']]) if wanted else soonest(gaps, routes)
        if not queue:
            sys.exit(f"Every topic{' in the plan for ' + job['name'] if job else ''} has a start link.")
        if job or not wanted:
            print(f"{len(queue)} topic{'' if len(queue) == 1 else 's'}{' in the plan for ' + job['name'] if job else ''} {'has' if len(queue) == 1 else 'have'} no start link yet. The start link is the one to do if you only do one.")
        print('Type the number of a link, or press Enter for the next topic, or type q to stop. Each pick is saved as you go.')
        saved = go_through(queue, routes, pick_start)
        print(f"\n{saved} start link{'' if saved == 1 else 's'} saved.", flush=True)
    else:
        known, makers, have = {}, defaultdict(Counter), defaultdict(set)
        for area, name, row in all_rows():
            known[row[1]] = row
            makers[urlsplit(row[1]).hostname][row[2]] += 1
            have[area, name].add(row[1])
        queue = find(wanted) if wanted else soonest({i for i, t in topics.items() if not have[t['area'], t['name']]}, routes)
        if not wanted:
            print(f'{len(queue)} topics have no links yet.')
        print('Paste a link, or press Enter for the next topic, or type q to stop. Each link is saved as you go.')
        saved = go_through(queue, routes, add_links(known, makers, have))
        print(f"\n{saved} link{'' if saved == 1 else 's'} added.", flush=True)

    if saved:
        plans.main()
        sys.exit(subprocess.run([sys.executable, str(ROOT / 'tools' / 'check.py')]).returncode)


if __name__ == '__main__':
    main()
