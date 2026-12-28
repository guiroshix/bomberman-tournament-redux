"""Bundle the GitHub Pages site as a single offline file."""
from pathlib import Path
import re,sys
root=Path(__file__).resolve().parent
read=lambda p:(root/p.split('?',1)[0]).read_text(encoding='utf8')
s=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+read(m[1])+'</style>',read('index.html'))
s=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+read(m[1])+'</script>',s)
Path(sys.argv[1] if len(sys.argv)>1 else 'Redux-Studio-EN.html').write_text(s,encoding='utf8')
