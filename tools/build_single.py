#!/usr/bin/env python3
"""Build one self-contained HTML file (for the Android/iOS WebView wrappers and
"Wortschatz-mobile.html", which open a local file and cannot fetch data/*.json).

  python3 tools/build_single.py dist/Wortschatz-mobile.html
"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else root / 'dist' / 'Wortschatz-mobile.html')
html = (root / 'index.html').read_text(encoding='utf8')
data = {k: json.loads((root / 'data' / f'{k}.json').read_text(encoding='utf8')) for k in ('vocab', 'remap', 'my')}
css = (root / 'css' / 'app.css').read_text(encoding='utf8')
js = (root / 'js' / 'app.js').read_text(encoding='utf8') + '\n' + (root / 'js' / 'plus.js').read_text(encoding='utf8')
html = re.sub(r'<link rel="stylesheet" href="css/app.css[^"]*">', lambda m: '<style>' + css + '</style>', html)
boot = re.search(r'<script>\n/\* Boot:.*?</script>', html, re.S)
payload = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
inline = '<script>window.APP_V=' + json.dumps(re.search(r"window.APP_V='([^']+)'", boot.group(0)).group(1)) + ';window.__WS=' + payload + ';</script>\n<script>' + js.replace('</script', '<\\/script') + '</script>'
html = html[:boot.start()] + inline + html[boot.end():]
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding='utf8')
print(out, round(out.stat().st_size / 1e6, 2), 'MB')
