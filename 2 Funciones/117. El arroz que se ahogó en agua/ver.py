# ver.py tiempos.json t1,t2 salida.jpg [cols]
import json,re,subprocess,sys,os,concurrent.futures as cf
from pathlib import Path
TJ,ts,out=sys.argv[1],[float(x) for x in sys.argv[2].split(',')],sys.argv[3]; cols=int(sys.argv[4]) if len(sys.argv)>4 else 7
V=Path(os.environ['SP'])/'ver'; V.mkdir(exist_ok=True)
T=open(TJ,encoding='utf8').read()
h=open('plantilla.html',encoding='utf8').read().replace('__TIEMPOS__',T).replace('__APERTURA__','{}').replace('__CLIPS__','{}').replace('__DURA__',str(json.loads(T)['dura']))
h=re.sub(r'<audio.*?</audio>','',h)
h=h.replace('<script src="vendor','<script>window.onerror=(m,s,l)=>{document.documentElement.innerHTML="<h1 style=font-size:60px>"+m+" "+l+"</h1>"}</script><script src="vendor')
h=h.replace('</body>','<script>const _i=setInterval(()=>{if(window.__listo){clearInterval(_i);pintar(parseFloat(location.hash.slice(1)))}},30)</script></body>')
open('prueba.html','w',encoding='utf8').write(h)
C=r'C:\Program Files\Google\Chrome\Application\chrome.exe'; u=Path('prueba.html').resolve().as_uri()
def f(i):
    p=V/f'{i:02d}.png'
    if p.exists(): p.unlink()
    subprocess.run([C,'--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',f'--user-data-dir={V}\\p{i}','--force-device-scale-factor=0.45','--window-size=1080,1920','--virtual-time-budget=5000',f'--screenshot={p}',f'{u}#{ts[i]}'],capture_output=True,timeout=90)
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(f,range(len(ts))))
from PIL import Image,ImageDraw
W,H=(360,640); r=(len(ts)+cols-1)//cols; S=Image.new('RGB',(W*cols,H*r))
for i,t in enumerate(ts):
    try: im=Image.open(V/f'{i:02d}.png').convert('RGB').resize((W,H))
    except Exception as e: print(i,e); continue
    ImageDraw.Draw(im).text((5,5),str(t),fill='red'); S.paste(im,(W*(i%cols),H*(i//cols)))
S.save(out,quality=88)
