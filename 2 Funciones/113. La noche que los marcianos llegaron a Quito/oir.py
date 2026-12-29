import sys
from faster_whisper import WhisperModel
import wave,json
m=WhisperModel('small',device='cpu',compute_type='int8')
s,_=m.transcribe(sys.argv[1],language='es',word_timestamps=True)
for x in s: print(round(x.start,1),round(x.end,1),x.text, [(w.word,round(w.start,2),round(w.end,2)) for w in x.words] if 13<x.start<16 or len(sys.argv)>2 else '')
