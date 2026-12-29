import sys,glob
from PIL import Image
fs=sorted(glob.glob('snapshots/frame-*.png'))
if len(fs)>1: fs=fs[:-1]
n=int(sys.argv[2]) if len(sys.argv)>2 else 5; w=360; h=640
im=Image.new('RGB',(w*n,h*((len(fs)+n-1)//n)))
for i,f in enumerate(fs): im.paste(Image.open(f).convert('RGB').resize((w,h)),((i%n)*w,(i//n)*h))
im.save(sys.argv[1],quality=85)
