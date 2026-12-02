# Typographie française des fichiers du dépôt : espace insécable avant
# « ; : ? ! » et à l'intérieur des guillemets français.
import re, sys
NB = ' '
def fr(t):
    t = re.sub(r'(?<=\S) (?=[:;?!](\s|$|\*|\)|»|<))', NB, t)
    t = t.replace('« ', '«' + NB).replace(' »', NB + '»')
    return t
if __name__ == '__main__':
    for f in sys.argv[1:]:
        s = open(f, encoding='utf8').read()
        out = []
        in_front = False
        for i, line in enumerate(s.split('\n')):
            # frontmatter YAML et commentaires HTML : clés « x: y » sans espace, inchangées
            out.append(fr(line))
        open(f, 'w', encoding='utf8').write('\n'.join(out))
