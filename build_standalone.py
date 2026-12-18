from pathlib import Path
import re
root=Path(__file__).resolve().parent
html=(root/'index.html').read_text()
css=(root/'style.css').read_text()
core=re.sub(r'^export ', '', (root/'core.js').read_text(), flags=re.M)
app=re.sub(r'^import .*?;\n','',(root/'app.js').read_text(),count=1,flags=re.M)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
html=html.replace('<script type="module" src="app.js"></script>','<script type="module">\n'+core+'\n'+app+'\n</script>')
(root/'standalone.html').write_text(html)
