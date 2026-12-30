import sys
from faster_whisper import WhisperModel
s,_=WhisperModel("small",device="cpu",compute_type="int8").transcribe(sys.argv[1],language="es",word_timestamps=True)
for g in s: print(f"{g.start:.2f}-{g.end:.2f}",g.text,'|',' '.join(f"{w.word.strip()}@{w.start:.2f}" for w in g.words))
