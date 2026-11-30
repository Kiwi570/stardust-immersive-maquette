"""Outil de travail : copie du site avec des chemins relatifs, pour l'aperçu publié (artifact), qui sert les pages
en .html sans réécriture d'adresse. Usage : python3 _suivi/outils/apercu-relatif.py <racine du site> <dossier de sortie>"""
import os, re, shutil, sys

racine, sortie = sys.argv[1], sys.argv[2]
shutil.rmtree(sortie, ignore_errors=True)
os.makedirs(sortie)

pages = {'/': 'index.html', '/work': 'work.html', '/about': 'about.html', '/contact': 'contact.html', '/404': '404.html'}
for f in os.listdir(os.path.join(racine, 'work')):
    if f.endswith('.html'):
        pages['/work/' + f[:-5]] = 'work/' + f

def chemin(p, prefixe):
    """Adresse absolue du site -> adresse relative depuis une page à la profondeur donnée."""
    if p.startswith('/assets/'):
        return prefixe + p[1:]
    m = re.match(r'^(/[^?#]*)?([?#].*)?$', p)
    base, reste = (m.group(1) or '/'), (m.group(2) or '')
    if base in pages:
        return prefixe + pages[base] + reste
    return p

def convertir_html(texte, prefixe):
    texte = re.sub(r'((?:href|src|data-[\w-]+)=")(/[^"]*)"', lambda m: m.group(1) + chemin(m.group(2), prefixe) + '"', texte)
    texte = re.sub(r'"(url|contact)":"(/[^"]*)"', lambda m: f'"{m.group(1)}":"{chemin(m.group(2), prefixe)}"', texte)
    texte = re.sub(r'([\s,"(\'])/assets/', lambda m: m.group(1) + prefixe + 'assets/', texte)
    return texte

for cle, fichier in pages.items():
    src = os.path.join(racine, fichier)
    prefixe = '../' * fichier.count('/')
    dst = os.path.join(sortie, fichier)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    with open(src, encoding='utf-8') as f:
        texte = convertir_html(f.read(), prefixe)
    with open(dst, 'w', encoding='utf-8') as f:
        f.write(texte)

for dossier, _, fichiers in os.walk(os.path.join(racine, 'assets')):
    if '/partage' in dossier:
        continue
    for f in fichiers:
        src = os.path.join(dossier, f)
        dst = os.path.join(sortie, os.path.relpath(src, racine))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if f.endswith('.css'):
            with open(src, encoding='utf-8') as h:
                t = h.read()
            t = re.sub(r"url\((['\"]?)/assets/", lambda m: f"url({m.group(1)}../", t)
            with open(dst, 'w', encoding='utf-8') as h:
                h.write(t)
        else:
            shutil.copy2(src, dst)

restes = []
for dossier, _, fichiers in os.walk(sortie):
    for f in fichiers:
        if f.endswith(('.html', '.css')):
            t = open(os.path.join(dossier, f), encoding='utf-8').read()
            restes += [(f, x) for x in re.findall(r'="(/[^"]{0,40})', t)]
print(sum(len(x) for _, _, x in os.walk(sortie)), 'fichiers ;', 'chemins absolus restants :', restes[:10] or 'aucun')
