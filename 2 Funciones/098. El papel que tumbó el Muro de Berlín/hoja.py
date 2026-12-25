from PIL import Image;import glob
f=[x for x in sorted(glob.glob('snapshots/frame*.png'))];W=330;H=587;c=5
im=Image.new('RGB',(W*c,H*((len(f)+c-1)//c)))
for i,x in enumerate(f): im.paste(Image.open(x).convert('RGB').resize((W,H)),((i%c)*W,(i//c)*H))
im.save('material/hoja.jpg',quality=88)
