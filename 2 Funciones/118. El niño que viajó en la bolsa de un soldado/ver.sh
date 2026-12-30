# ver.sh motor "t1,t2,..." → hoja.png
rm -rf snapshots; npx --yes hyperframes@0.8.33 snapshot --at $2 2>&1 | grep -iE "error|falta|fail" | head
../../.motor/venv/Scripts/python -X utf8 - "$2" <<'P'
from PIL import Image
import glob,sys,os,re
f=sorted((x for x in glob.glob('snapshots/**/*.png',recursive=True) if 'contact' not in x),key=lambda x:[int(n) for n in re.findall(r'\d+',os.path.basename(x))]); n=len(f); c=min(7,n); w=360;h=640
import math
S=Image.new('RGB',(c*w,math.ceil(n/c)*h))
for i,x in enumerate(f): S.paste(Image.open(x).convert('RGB').resize((w-4,h-4)),((i%c)*w,(i//c)*h))
S.save('hoja.png'); print(n,[os.path.basename(x) for x in f[:4]])
P
