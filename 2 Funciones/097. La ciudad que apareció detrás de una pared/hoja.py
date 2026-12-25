import glob,sys
from PIL import Image
f=sorted(glob.glob('snapshots/frame-*.png'))[:int(sys.argv[2])];w,h=400,711;c=5;r=-(-len(f)//c)
W=Image.new('RGB',(w*c,h*r))
for i,p in enumerate(f): W.paste(Image.open(p).convert('RGB').resize((w,h)),(i%c*w,i//c*h))
W.save(sys.argv[1])
