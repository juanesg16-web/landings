"""Arma tienda.js y tienda.css desde las piezas. Uso: python3 build.py"""
import re
m=open('_markup.html').read().replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
js=open('_app.js').read().replace('`__MARKUP__`','`'+m+'`')
open('tienda.js','w').write(js)
css=open('_estilos.css').read()
def scope(sel):
    out=[]
    for s in sel.split(','):
        s=s.strip()
        if s.startswith(':root'): out.append('#gc-app')
        elif s.startswith('html'): out.append(s)
        elif s.startswith('#gc-app'): out.append(s)
        else: out.append('#gc-app '+s)
    return ','.join(out)
res=re.sub(r'([^{}]+)\{',lambda mm: scope(mm.group(1))+'{',css)
open('tienda.css','w').write(res)
print('ok',len(js),len(res))
