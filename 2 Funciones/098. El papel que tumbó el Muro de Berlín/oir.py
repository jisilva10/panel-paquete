from faster_whisper import WhisperModel
s,_=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=6).transcribe("voz-qwen.wav",language="es",word_timestamps=True)
for g in s: print(round(g.words[0].start,2),round(g.words[-1].end,2),g.text)
