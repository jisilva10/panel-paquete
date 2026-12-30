import json,sys
from faster_whisper import WhisperModel
s,_=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=4).transcribe("voz-qwen.wav",language="es",word_timestamps=True)
for x in s: print(f'{x.start:.1f}-{x.end:.1f}',x.text)
T=json.load(open("tiempos-qwen.json"))
for l in T["lineas"]: print(l["ini"],l["fin"],round((l["fin"]-l["ini"])/len(l["palabras"]),2),l["texto"][:60])
print(T["dura"])
