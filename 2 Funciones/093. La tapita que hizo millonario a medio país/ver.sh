# ver.sh salida t1,t2,...  → hoja de fotogramas (dos tandas a la vez, en carpetas aparte)
O=$1; IFS=, read -ra A <<< "$2"; N=${#A[@]}; H=$(( (N+1)/2 )); W=/c/Users/Joaquin/AppData/Local/Temp/claude/s/701661214319/scratchpad
j(){ local IFS=,; echo "$*"; }
for k in 0 1; do D=$W/p$k; mkdir -p $D; rm -rf $D/snapshots; cp -ru clips fuentes vendor hyperframes.json $D/; for c in $(ls $D/clips); do [ $(ls $D/clips/$c | wc -l) = $(ls clips/$c | wc -l) ] || { rm -rf $D/clips/$c; cp -r clips/$c $D/clips/; }; done; cp index.html mezcla.wav $D/; done
(cd $W/p0; npx --yes hyperframes@0.8.33 snapshot --at $(j "${A[@]:0:H}") >log 2>&1) & (cd $W/p1; npx --yes hyperframes@0.8.33 snapshot --at $(j "${A[@]:H}") >log 2>&1) & wait
rm -rf $W/j; mkdir $W/j; i=0; for ((n=0;n<H;n++)); do cp $W/p0/snapshots/frame-$(printf %02d $n)-*.png $W/j/$(printf %02d $i).png; i=$((i+1)); done; for ((n=0;n<N-H;n++)); do cp $W/p1/snapshots/frame-$(printf %02d $n)-*.png $W/j/$(printf %02d $i).png; i=$((i+1)); done
C=${3:-6}; ffmpeg -nostdin -v error -y -i $W/j/%02d.png -vf "scale=330:-2,tile=${C}x$(( (N+C-1)/C ))" -frames:v 1 $W/$O.jpg; echo $O $N
