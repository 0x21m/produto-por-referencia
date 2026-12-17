"""Gera produto-por-referencia.skill com só o que o Claude usa: SKILL.md, references/ e assets/.
Ficam fora: README.md, docs/ (imagens do guia), evals/, este script e node_modules.
Uso: python empacotar.py
"""
import zipfile
from pathlib import Path

raiz = Path(__file__).parent
nome = 'produto-por-referencia'
saida = raiz / f'{nome}.skill'
itens = [raiz / 'SKILL.md', *sorted((raiz / 'references').rglob('*')), *sorted((raiz / 'assets').rglob('*'))]

with zipfile.ZipFile(saida, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in itens:
        if f.is_file() and 'node_modules' not in f.parts:
            z.write(f, f'{nome}/{f.relative_to(raiz).as_posix()}')

with zipfile.ZipFile(saida) as z:
    nomes = z.namelist()
assert f'{nome}/SKILL.md' in nomes and not any('/docs/' in n or '/evals/' in n for n in nomes)
print(f'{saida.name}: {len(nomes)} arquivos, {saida.stat().st_size // 1024} KB')
