"""Arma tienda.js y tienda.css desde las piezas. Uso: python3 build.py"""
import re
m=open('_markup.html').read().replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
js=open('_app.js').read().replace('`__MARKUP__`','`'+m+'`')
open('tienda.js','w').write(js)
css=open('_estilos.css').read()
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
def scope(sel):
    out=[]
    for s in sel.split(','):
        s=s.strip()
        if not s: continue
        if s.startswith(':root'): out.append('#gc-app')
        elif s.startswith('html') or s.startswith('#gc-app'): out.append(s)
        else: out.append('#gc-app '+s)
    return ','.join(out)
def bloques(t):
    """Recorre reglas de primer nivel: @keyframes queda igual, @media se recorre por dentro."""
    out,i=[],0
    while i<len(t):
        j=t.find('{',i)
        if j<0: out.append(t[i:]);break
        head=t[i:j].strip()
        d,k=1,j+1
        while d and k<len(t):
            d+= {'{':1,'}':-1}.get(t[k],0);k+=1
        body=t[j+1:k-1]
        if head.startswith('@keyframes'): out.append(head+'{'+body+'}')
        elif head.startswith('@media') or head.startswith('@supports'): out.append(head+'{'+bloques(body)+'}')
        else: out.append(scope(head)+'{'+body+'}')
        i=k
    return ''.join(out)
res=bloques(css)
open('tienda.css','w').write(res)
print('ok',len(js),len(res))
