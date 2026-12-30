# ver.py tiempos.json t1,t2,... salida.jpg [cols] -> hoja de cuadros sueltos
import json,re,subprocess,sys,os,concurrent.futures as cf
from pathlib import Path
TJ,ts,out=sys.argv[1],[float(x) for x in sys.argv[2].split(',')],sys.argv[3]; cols=int(sys.argv[4]) if len(sys.argv)>4 else 7
T=open(TJ,encoding='utf8').read()
h=open('plantilla.html',encoding='utf8').read().replace('__TIEMPOS__',T).replace('__APERTURA__','{}').replace('__CLIPS__','{}').replace('__DURA__',str(json.loads(T)['dura']))
h=re.sub(r'<audio.*?</audio>','',h)
h=h.replace('</body>','<script>window.onerror=(m,s,l)=>{document.body.innerHTML="<h1 style=font-size:60px>"+m+" "+l+"</h1>"};const _i=setInterval(()=>{if(window.__listo){clearInterval(_i);pintar(parseFloat(location.hash.slice(1)))}},30)</script></body>')
open('prueba.html','w',encoding='utf8').write(h); os.makedirs('ver',exist_ok=True)
C=r'C:\Program Files\Google\Chrome\Application\chrome.exe'; u=Path('prueba.html').resolve().as_uri()
def f(i):
    p=Path(f'ver/{i:02d}.png').resolve()
    if p.exists(): p.unlink()
    subprocess.run([C,'--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',f'--user-data-dir={Path("ver").resolve()}\\p{i%4}_{i}','--force-device-scale-factor=0.4','--window-size=1080,1920','--virtual-time-budget=4000',f'--screenshot={p}',f'{u}#{ts[i]}'],capture_output=True,timeout=60)
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(f,range(len(ts))))
from PIL import Image,ImageDraw
W,H=300,533; r=(len(ts)+cols-1)//cols; S=Image.new('RGB',(W*cols,H*r))
for i,t in enumerate(ts):
    try: im=Image.open(f'ver/{i:02d}.png').convert('RGB').resize((W,H))
    except Exception as e: print(i,e); continue
    ImageDraw.Draw(im).text((5,5),str(t),fill='red'); S.paste(im,(W*(i%cols),H*(i//cols)))
S.save(out,quality=88)
