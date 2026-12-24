python -X utf8 armar.py; python -X utf8 prev.py $1; node -e "
const s=require('fs').readFileSync('index.html','utf8');[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach(x=>{try{new Function(x[1])}catch(e){console.log('ERR',e.message);process.exit(1)}})"
