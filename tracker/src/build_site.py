import re
s=open('index.src.html',encoding='utf-8').read()
bg=open('bg.js',encoding='utf-8').read()
assert '<!--BGJS-->' in s and '</script>' not in bg
open('index.html','w',encoding='utf-8').write(s.replace('<!--BGJS-->','<script>\n'+bg+'\n</script>'))
print('built',len(s)+len(bg))
