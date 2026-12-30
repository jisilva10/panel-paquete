# las revisiones, a la vez
PY=../../.motor/venv/Scripts/python; export PYTHONUTF8=1
$PY ../../.motor/revisar_celeste.py salida/video.mp4 > $1/r1.txt 2>&1 &
(ffmpeg -nostdin -v error -i salida/video.mp4 -f null - > $1/r2.txt 2>&1; echo "fin errores" >> $1/r2.txt) &
ffmpeg -nostdin -loglevel error -y -i salida/video.mp4 -vf "fps=1,scale=300:533,tile=10x3" $1/hoja_%02d.jpg &
ffmpeg -nostdin -hide_banner -i salida/video.mp4 -af ebur128,silencedetect=n=-45dB:d=0.35 -vn -f null - 2>&1 | grep -E "I:|silence" | tail -4 > $1/r3.txt &
wait; cat $1/r1.txt $1/r2.txt $1/r3.txt; ffprobe -v error -show_entries format=duration,size -of csv=p=0 salida/video.mp4
