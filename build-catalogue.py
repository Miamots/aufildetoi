from pathlib import Path
import json
p=Path(__file__).resolve().parent/'assets'
catalogue={f.stem:json.loads(f.read_text(encoding='utf-8')) for f in p.glob('*.json')}
(p/'catalogue.js').write_text('window.CATALOGUE = '+json.dumps(catalogue,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
