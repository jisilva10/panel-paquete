s=open('mundo.js',encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
r('''<path d="${out}${din.replace(/^M/, "M")}" fill="none"/><path fill-rule="evenodd" d="${out}Z ${din}Z" fill="#fbf6ea" stroke="${INK}" stroke-width="7"/>''','''<path fill-rule="evenodd" d="${out}Z ${din}Z" fill="#fbf6ea"/><path d="${out}" fill="none" stroke="${INK}" stroke-width="7"/><path d="${din}" fill="none" stroke="${INK}" stroke-width="5"/>''')
r('''s.push(`<g id="cuch"><path d="M10 -62''','''s.push(`<g id="cuch"><g stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" fill="#fffaf0"><path d="M10 -62 Q24 -54 36 -68 L33 -72 Q22 -61 11 -69Z M33 -71 L44 -100"/><ellipse cx="46" cy="-105" rx="4" ry="6.4" transform="rotate(20 46 -105)"/><circle cx="35" cy="-71" r="4.2"/></g><path d="M10 -62''')
r('''hair: pelo("#2c211c"), stick: 0 }, 0, 0, 1, false)}</g>`);''','''hair: pelo("#2c211c") + `<path d="M3 -80 Q7 -84.5 11 -80.4 L10.6 -79.4 Q7 -83 3.6 -79Z" fill="#6b2323"/>`, stick: 0 }, 0, 0, 1, false)}</g>`);''')
r('[2560, 860, 1050]','[2500, 880, 830]')
open('mundo.js','w',encoding='utf8').write(s)
a=open('armar.py',encoding='utf8').read()
a=a.replace("open('plantilla.html','w'","h=h.replace('</style>','.top .mo{stroke-width:.4px}.mo-nino{display:none}</style>')\nopen('plantilla.html','w'")
open('armar.py','w',encoding='utf8').write(a)
