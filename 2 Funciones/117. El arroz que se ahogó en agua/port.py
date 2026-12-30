import subprocess,os
from pathlib import Path
SP=os.environ['SP']; h=open('prueba.html',encoding='utf8').read()
h=h.replace("pintar(parseFloat(location.hash.slice(1)))","CAMS[12]=()=>[1900,330,4700];pintar(56.9);$('sub').textContent=''")
open('prueba2.html','w',encoding='utf8').write(h)
subprocess.run([r'C:\Program Files\Google\Chrome\Application\chrome.exe','--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',f'--user-data-dir={SP}/ver/pp','--window-size=1080,1920','--virtual-time-budget=5000',f'--screenshot={SP}/escena.png',Path('prueba2.html').resolve().as_uri()],capture_output=True,timeout=90)
