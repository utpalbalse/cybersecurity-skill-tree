"""Reads the link files. The other scripts share it, so there is nothing to run here."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TYPES = ['Article', 'Video', 'Course', 'Lab', 'Book', 'Reference', 'Tool']
ROW = re.compile(r'^\| \[([^\]|]+)\]\((https?://[^\s)|]+)\) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$')
START = re.compile(r'^\*\*Start with this:\*\* \[([^\]]+)\]\((https?://[^\s)]+)\)\. (\S.*)$')
PRICE = re.compile(r'^(Free|Free account|Free to audit|(From )?(\$|£|€|CHF )\d[\d,]*(/month|/year)?)$')
TIME = re.compile(r'^(as needed|~?(\d+ h( \d+ min)?|\d+ min))$')


def file_of(area):
    return ROOT / 'links' / f'{area}.md'


def read(area):
    """Gives {topic name: {'rows': [(title, link, from, type, price, time)], 'start': (title, link, why) or None}}."""
    out, topic = {}, None
    for line in file_of(area).read_text(encoding='utf8').splitlines():
        row, start = ROW.match(line), START.match(line)
        if line.startswith('## '):
            topic = out[line[3:].strip()] = {'rows': [], 'start': None}
        elif topic and row:
            topic['rows'].append(row.groups())
        elif topic and start:
            topic['start'] = start.groups()
    return out


def minutes(text):
    """Reads ~8 h, 1 h 30 min, 45 min, and what people type: 45, 2h, 2h30, 1.5 h. Gives nothing for anything else."""
    m = re.match(r'~?\s*(?:(\d+(?:\.\d+)?)\s*h[a-z]*)?\s*(?:(\d+)\s*(?:m[a-z]*)?)?$', text.strip().lower())
    return round(float(m.group(1) or 0) * 60) + int(m.group(2) or 0) if m else None
