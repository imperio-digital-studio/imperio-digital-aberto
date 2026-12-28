import re,sys,pathlib
s=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'aula.html').read_text().lower()
checks=[('doctype','<!doctype html' in s),('lang pt-BR','lang="pt-br"' in s),('title',bool(re.search(r'<title>.+</title>',s))),('h1',bool(re.search(r'<h1>.+</h1>',s))),('parágrafo','<p>' in s)]
for n,ok in checks: print(('OK ' if ok else 'FALTA ')+n)
print(f"{sum(o for _,o in checks)}/5")
