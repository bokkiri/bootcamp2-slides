"""index.html·cheatsheet.html + style.css + assets + captures → 단일 HTML 파일 2개.
캡처·그림을 넣은 뒤 다시 실행하면 배포본에도 들어갑니다:  python package.py
"""
from pathlib import Path
import base64
import re

root = Path(__file__).parent
MIME = {'.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.otf': 'font/otf'}
lic = (root / 'assets/Pretendard-LICENSE.txt').read_text(encoding='utf-8')


def data_uri(rel):
    f = root / rel
    return f'data:{MIME[f.suffix]};base64,' + base64.b64encode(f.read_bytes()).decode()


def bundle(src, out):
    s = (root / src).read_text(encoding='utf-8')
    css = (root / 'style.css').read_text(encoding='utf-8')
    s = re.sub(r'<link rel="stylesheet" href="style\.css(?:\?v=\d+)?">', lambda m: '<style>\n' + css + '\n</style>', s)
    # 있는 파일만 인라인. 없는 캡처는 경로 그대로 두어 빈 자리로 표시됨
    missing = []
    for rel in sorted(set(re.findall(r'(?:assets|captures)/[\w.\-]+\.(?:png|jpg|svg|otf)', s))):
        if (root / rel).exists():
            s = s.replace(rel, data_uri(rel))
        else:
            missing.append(rel)
    s = s.replace('</head>', '<!-- Bundled Pretendard font license\n' + lic + '\n-->\n</head>')
    assert not any(m.startswith('assets/') for m in missing), f'그림 없음: {missing}'
    (root / out).write_text(s, encoding='utf-8')
    print(f'{out}: {(root / out).stat().st_size:,} bytes')
    return s, missing


s, missing = bundle('index.html', '클로드코드_2차부트캠프.html')
assert s.count('<section class="slide') == 31
print('캡처 없음(빈 자리로 표시):', ', '.join(missing) if missing else '없음')
bundle('cheatsheet.html', '치트시트_2차부트캠프.html')
