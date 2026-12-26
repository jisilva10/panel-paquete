# bash foto.sh nombre t1,t2,t3...  → reparte en 3 procesos y arma una hoja
N=$1; rm -rf material/s_$N; mkdir -p material/s_$N; IFS=, read -ra A <<< "$2"; C=$(( (${#A[@]}+2)/3 ))
for p in 0 1 2; do L=$(IFS=,; echo "${A[*]:$((p*C)):$C}"); [ -n "$L" ] && (npx --yes hyperframes@0.8.33 snapshot --no-end --describe false --at $L -o material/s_$N/$p > material/s_$N/$p.log 2>&1) & done; wait
../../.motor/venv/Scripts/python -X utf8 hoja.py $N
