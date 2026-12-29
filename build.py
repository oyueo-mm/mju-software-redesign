#!/usr/bin/env python3
"""src/와 assets/를 파일 하나(dist/index.html)로 묶습니다. 사용법: python3 build.py"""
import base64, pathlib, re
R = pathlib.Path(__file__).parent
uri = lambda p, t: f'data:{t};base64,' + base64.b64encode(p.read_bytes()).decode()
css = (R/'src/style.css').read_text().replace('../assets/fonts/Pretendard-subset.woff2', uri(R/'assets/fonts/Pretendard-subset.woff2', 'font/woff2'))
js = '\n'.join((R/'src'/f).read_text() for f in ('data.js', 'scene.js', 'app.js'))
imgs = {f'{d}/{p.stem}': uri(p, 'image/jpeg') for d in ('people', 'photos') for p in sorted((R/'assets'/d).glob('*.jpg'))}
js = js.replace('src="../assets/photos/${p.img}.jpg"', 'src="${IMG[`photos/${p.img}`]}"').replace('src="../assets/people/${p.img}.jpg"', 'src="${IMG[`people/${p.img}`]}"')
forms = {p.stem: uri(p, 'image/webp') for p in sorted((R/'assets/forms').glob('*.webp'))}
js = js.replace("const FORM = id => `../assets/forms/${id}.webp`;", 'const FORM = id => FORMS3D[id];')
assert '../assets' not in js + css
js = 'const IMG=' + repr(imgs) + ',FORMS3D=' + repr(forms) + ';\n' + js
h = (R/'src/index.html').read_text()
h = h.replace('<link rel="stylesheet" href="style.css">', '<style>' + css + '</style>')
h = h.replace('<script src="data.js"></script>\n<script src="scene.js"></script>\n<script src="app.js"></script>', '<script>' + js + '</script>')
(R/'dist').mkdir(exist_ok=True); (R/'dist/index.html').write_text(h)
print('dist/index.html', len(h)//1024, 'KB')
