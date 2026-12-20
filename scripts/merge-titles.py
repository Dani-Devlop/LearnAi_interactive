#!/usr/bin/env python3
"""v6 W-2 helper: merge authored native titles/goals into src/content/titles/<loc>.mjs.

Usage: python3 scripts/merge-titles.py <batch.json>
batch.json = { "<locale>": { "<lessonId>": { "t": "...", "g": "..." } }, ... }

The .mjs files keep their banner comments; only the TITLES object is rebuilt
(sorted by lesson id, UTF-8, deterministic). Refuses unknown locales and
duplicate keys with different content unless --force is passed.
"""
import json
import re
import sys
import io
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES_DIR = os.path.join(ROOT, 'src', 'content', 'titles')
LOCALES = ['zh', 'hi', 'es', 'fr', 'pt', 'ru', 'ja', 'de']
VALID_IDS = None


def valid_lesson_ids():
    global VALID_IDS
    if VALID_IDS is None:
        import subprocess
        out = subprocess.run(
            ['node', '--input-type=module', '-e',
             "import { LESSONS } from './src/lib/lesson-index.js'; console.log(LESSONS.map(l=>l.id).join('\\n'))"],
            cwd=ROOT, capture_output=True, text=True)
        VALID_IDS = set(out.stdout.strip().split('\n'))
    return VALID_IDS


def load_mjs(path):
    """Returns (banner_lines, dict)."""
    text = io.open(path, encoding='utf-8').read()
    m = re.search(r'^export const TITLES = (\{.*\})\s*$', text, re.S | re.M)
    if not m:
        raise SystemExit('cannot find TITLES export in ' + path)
    banner = text[: m.start()].splitlines()
    data = json.loads(m.group(1))
    return banner, data


def dump_mjs(path, banner_lines, data):
    body = json.dumps(data, ensure_ascii=False, indent=1, sort_keys=True)
    out = '\n'.join(banner_lines) + '\nexport const TITLES = ' + body + '\n'
    io.open(path, 'w', encoding='utf-8').write(out)


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    batch = json.load(io.open(sys.argv[1], encoding='utf-8'))
    ids = valid_lesson_ids()
    for loc, entries in batch.items():
        if loc not in LOCALES:
            raise SystemExit('unknown locale: ' + loc)
        for lid, v in entries.items():
            if lid not in ids:
                raise SystemExit('unknown lesson id: ' + lid)
            if set(v.keys()) != {'t', 'g'}:
                raise SystemExit(lid + '/' + loc + ' must have exactly t and g')
            if not str(v['t']).strip() or not str(v['g']).strip():
                raise SystemExit(lid + '/' + loc + ' has empty t or g')
    total_new = 0
    for loc, entries in batch.items():
        path = os.path.join(TITLES_DIR, loc + '.mjs')
        banner, data = load_mjs(path)
        for lid, v in entries.items():
            if lid in data and data[lid] != v:
                raise SystemExit('conflicting existing entry ' + lid + '/' + loc + ' (use --force to override)')
            data[lid] = v
        dump_mjs(path, banner, data)
        total_new += len(entries)
        print(loc + ': ' + str(len(entries)) + ' entries merged, file total ' + str(len(data)))
    print('OK: ' + str(total_new) + ' native title/goal pairs merged')


if __name__ == '__main__':
    main()
