"""Writes the step-by-step plan for each job into plans/.

  python3 tools/plans.py

Run it after you change a start link, or the price or time of one. build.py runs it too.
A box that is ticked in a plan stays ticked.
"""
import datetime, json, re, sys
from pathlib import Path

import links

PLANS = links.ROOT / 'plans'
LEVELS = {1: 'Basic topics', 2: 'Intermediate topics', 3: 'Advanced topics'}
STEP = re.compile(r'^- \[[ xX]\] \d+\. \*\*(.+?)\*\*')


def count(n, word):
    return f"{n} {word}{'' if n == 1 else 's'}"


def about(m):
    return f'about {int(m / 60 + .5)} hours' if m >= 90 else f'about {max(5, 5 * int(m / 5 + .5))} minutes'


def clock(m):
    return (str(m), 'min') if m < 60 else (f'{int(m / 30 + .5) / 2:g}', 'h')


def spread(rows):
    """The price and time of a topic's links together, for a step where nobody has picked the one to start with."""
    free = sum(r[4].startswith('Free') for r in rows)
    price = 'Free' if free == len(rows) else 'Free and paid' if free else 'Paid'
    timed = sorted((r for r in rows if links.minutes(r[5])), key=lambda r: links.minutes(r[5]))
    if not timed:
        return price, 'as needed'
    ends = timed[0], timed[-1]
    (a, u), (b, v) = (clock(links.minutes(r[5])) for r in ends)
    return price, '~' * any(r[5].startswith('~') for r in ends) + (f'{a} {u}–' if u != v else f'{a}–' if a != b else '') + f'{b} {v}'


def anchor(name):
    """Where GitHub puts a heading: lower case, no punctuation, hyphens for spaces."""
    return re.sub(r'[^\w\- ]', '', name.lower()).replace(' ', '-')


def split(text):
    """$999 (the course is more) becomes $999, the course is more."""
    return re.sub(r'^(.+?) \((.+)\)$', r'\1, \2', text)


def share(n, read):
    """16 of 48 as 33%. What only one ad names is not in the count, so 0 means one ad or none."""
    x = (n or 1) / read * 100
    return f"{'' if n else 'at most '}{int(x + .5)}%" if x >= (1 if n else .5) else 'under 1%'


MARK = {'*': '**Start with this.**', '+': 'Often recommended.', '~': 'Covers a lot of this plan.'}


def exams(job, data):
    """The certifications of a job, as a table. They stay out of the steps and the hours."""
    ads, day = job['ads'], datetime.date.fromisoformat(data['counted'])
    read, some, day = ads['read'], ads['read'] - ads['none'], f'{day:%B} {day.day}, {day.year}'
    info = {c['id']: c for c in data['certs']}
    picks = [(info[i], marks, n) for i, marks, n in job['certs']]
    rest = ', '.join(name + ('' if ads['few'] else f' {share(n, read)}') + (f' ({more[0]})' if more else '') for name, n, *more in ads['rest'])
    out = ['', '## Certifications', '']
    if not picks:
        return out + [f"{read} open ads for this job were read on {day}, and {f'only {some} of them name' if some else 'none of them names'} a certification, so there is no list here." + (f' Named: {rest}.' if rest else '')]
    cols = ['Certification'] + ['Job ads that name it'] * (not ads['few']) + ['Exam price', 'Study time', 'To keep it, per year', 'Experience', 'Steps on the exam']
    out += ['Optional, and not part of the steps or hours above.', '', f"| {' | '.join(cols)} |", '| ' + ' | '.join(['---'] * len(cols)) + ' |']
    for c, marks, n in picks:
        name = f"[{c['name']}]({c['url']}), {c['by']}" + (f". {c['note'][0].upper()}{c['note'][1:]}" if 'note' in c else '') + '.' + ''.join(f' {MARK[m]}' for m in '*+~' if m in marks)
        steps = f"{len(set(c['topics']) & set(job['steps']))} of {len(job['steps'])}"
        out.append('| ' + ' | '.join([name] + [share(n, read)] * (not ads['few']) + [split(c[k]) for k in ('price', 'time', 'keep', 'years')] + [steps]) + ' |')
    if rest:
        out += ['', f"Also named{'' if ads['few'] else ', but rarely or for other topics'}: {rest}."]
    text = [f"Only {read} open ads for this job turned up on {day}, too few for percentages. " + (f"{ads['none']} of them name no certification." if some else 'None of them names a certification.')
            if ads['few'] else f"Counted on {day} in {read} open ads for this job, from {ads['companies']} companies. {share(ads['none'], read).capitalize()} of the ads name no certification."]
    if any('+' in marks for _, marks, _ in picks):
        text.append('Often recommended: in surveys, forums and career guides for this job.')
    if any(c['by'] in ('ISC2', 'ISACA') and c['years'][0].isdigit() for c, _, _ in picks):
        text.append('ISC2 and ISACA let you pass an exam first and get the certificate once you have the years.')
    return out + ['', ' '.join(text)]


def make():
    """Gives {file name: text} for every plan and for the list of plans."""
    data = json.loads((links.ROOT / 'topics.json').read_text(encoding='utf8'))
    areas = {a['id']: a['name'] for a in data['areas']}
    topics = {t['id']: t for t in data['topics']}
    found = {a: links.read(a) for a in areas}

    def first(t):
        """The row of a topic's start link, if it has one."""
        here = found[t['area']][t['name']]
        return next((r for r in here['rows'] if here['start'] and r[1] == here['start'][1]), None)

    def total(ids):
        return sum(links.minutes(row[5]) or 0 for row in map(first, ids) if row)

    out, table = {}, []
    for job in data['jobs']:
        ids = [topics[i] for i in job['steps']]
        none = sum(not first(t) for t in ids)
        loose = sum(bool(first(t)) and not links.minutes(first(t)[5]) for t in ids)
        gaps = [f"{count(none, 'step')} where you choose the link"] * bool(none) + [f"{count(loose, 'step')} with no set time"] * bool(loose)
        text = [f"# {job['name']}", '',
                f"{count(len(ids), 'step')}. As a first pass, the start links take {about(total(ids))}." + (f" That leaves out {' and '.join(gaps)}." if gaps else ''), '',
                'Go from top to bottom: a step only needs the steps above it. To keep track here, fork this project and change `[ ]` to `[x]`. [The map](../README.md) has the same plan with boxes that you can click.']
        n = 0
        for level, name in LEVELS.items():
            stage = [t for t in ids if t['level'] == level]
            if stage:
                text += ['', f'## {name}', '', f"{count(len(stage), 'step')}" + (f', {about(total(stage))}.' if total(stage) else '.')]
            area = None
            for t in stage:
                if t['area'] != area:
                    area = t['area']
                    text += ['', f'### {areas[area]}', '']
                n += 1
                row, here = first(t), f"../links/{area}.md#{anchor(t['name'])}"
                if row:
                    title, url, who, kind, price, time = row
                    line = f'[{title}]({url}). {who}, {kind.lower()}, {price[0].lower() + price[1:]}, {time}.' + (f' [More links]({here})' if len(found[area][t['name']]['rows']) > 1 else '')
                else:
                    rows = found[area][t['name']]['rows']
                    line = f"choose from [{count(len(rows), 'link')}]({here}). {', '.join(spread(rows))}." if len(rows) > 1 else f'[see the link]({here}).' if rows else f'no links yet. [Add one]({here})'
                text.append(f"- [ ] {n}. **{t['name']}**: {line}")
        text += exams(job, data)
        file = job['id'][4:] + '.md'   # job-soc-analyst becomes soc-analyst.md
        out[file] = '\n'.join(text) + '\n'
        table.append(f"| [{job['name']}]({file}) | {len(ids)} | {about(total(ids))} | {none or ''} |")
    out['README.md'] = '\n'.join([
        '# Plans, by job', '',
        'A plan lists the topics for one job in the order to learn them. Each step has a box to tick and one link to start with, its price and its time. Where nobody has picked that link yet, you choose from a few. The hours are for a first pass: the start links alone. The certifications for the job are at the end.', '',
        'The jobs that people search for most come first.', '',
        '| Job | Steps | Time | Steps where you choose the link |', '| --- | --- | --- | --- |'] + table) + '\n'
    return out


def ticks(text):
    """The topics whose boxes are ticked."""
    return {STEP.match(line).group(1) for line in text.splitlines() if STEP.match(line) and line[3] in 'xX'}


def tick(text, names):
    return '\n'.join(f'- [x{line[4:]}' if STEP.match(line) and STEP.match(line).group(1) in names else line for line in text.split('\n'))


def problems():
    """What is out of date in plans/, for check.py."""
    want, bad = make(), []
    for name, text in want.items():
        file = PLANS / name
        have = file.read_text(encoding='utf8').replace('- [X] ', '- [x] ') if file.exists() else ''
        if have != tick(text, ticks(have)):
            bad.append(f'plans/{name} is out of date. Run python3 tools/plans.py')
    return bad + [f'plans/{f.name} belongs to no job. Delete it' for f in sorted(PLANS.glob('*.md')) if f.name not in want]


def main():
    PLANS.mkdir(exist_ok=True)
    want = make()
    for name, text in want.items():
        file = PLANS / name
        file.write_text(tick(text, ticks(file.read_text(encoding='utf8')) if file.exists() else set()), encoding='utf8')
    print(f'plans/: {len(want) - 1} plans')
    for f in sorted(PLANS.glob('*.md')):
        if f.name not in want:
            print(f'plans/{f.name} belongs to no job. If you renamed the job, delete it.')


if __name__ == '__main__':
    main()
