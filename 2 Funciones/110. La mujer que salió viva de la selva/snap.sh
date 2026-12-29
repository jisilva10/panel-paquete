# snap.sh t1,t2,… : cuadros sueltos en paralelo (dos procesos)
rm -rf snapshots; npx --yes hyperframes@0.8.33 snapshot --at $1 2>&1 | tail -4
