import sys,glob,re,os
from PIL import Image
n=sys.argv[1];fs=[]
for p in '012':
    g=[f for f in glob.glob(f'material/s_{n}/{p}/**/*.png',recursive=True) if 'contact' not in f and 'sheet' not in f]
    fs+=sorted(g,key=lambda f:float(re.findall(r'at-([\d.]+)s\.png',f)[-1]))
c=min(6,len(fs));w=360;h=640;im=Image.new('RGB',(c*w,((len(fs)-1)//c+1)*h))
for i,f in enumerate(fs): im.paste(Image.open(f).convert('RGB').resize((w,h)),(i%c*w,i//c*h))
im.save(f'material/{n}.jpg',quality=88);print(len(fs),[os.path.basename(f) for f in fs][:3])
