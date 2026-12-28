# hoja.sh salida t1,t2,... (hasta 10): cuadros sueltos en una sola imagen
rm -rf snapshots; npx --yes hyperframes@0.8.33 snapshot --at $2 >/dev/null 2>&1
rm -f snapshots/contact*; ls snapshots/*.png | sort > /tmp/l108; n=$(($(echo $2 | tr ',' '\n' | wc -l)))
i=0; mkdir -p hojas; rm -f hojas/_*; while read f && [ $i -lt $n ]; do ffmpeg -nostdin -loglevel error -y -i "$f" -vf scale=400:-1 hojas/_$(printf %02d $i).png; i=$((i+1)); done < /tmp/l108
ffmpeg -nostdin -loglevel error -y -i hojas/_%02d.png -vf "tile=5x2" -frames:v 1 hojas/$1.jpg
