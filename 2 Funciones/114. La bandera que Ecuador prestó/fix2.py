def r(f,ps):
    s=open(f,encoding='utf8').read()
    for a,b in ps:
        assert s.count(a)>=1,(f,a); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
r('mundo.js',[
('<g transform="translate(-690 876)">` + P([[-92, -24]','<path d="M-384 930 V800" stroke="#6a4a30" stroke-width="8"/><g transform="translate(-384 800)">` + P([[-92, -24]'),
('[-500, 862, 480]','[-468, 846, 430]'),
('font-size="17" fill="${INK}">EL IMPARCIAL','font-size="14" fill="${INK}">EL IMPARCIAL'),
('[-150, 520, 1]','[-150, 520, 1], [-560, 640, 0.6], [-330, 690, 0.45]'),
])
