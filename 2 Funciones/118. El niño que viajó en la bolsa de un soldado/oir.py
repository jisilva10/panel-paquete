import json
from faster_whisper import WhisperModel
import sys
segs,_=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=5).transcribe(sys.argv[1],language="es",word_timestamps=True)
for s in segs: print(round(s.start,2),round(s.end,2),s.text)
print()
