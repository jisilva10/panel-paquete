from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
s,_=m.transcribe('v16.wav',language='es',word_timestamps=True,initial_prompt='Isabel Godín, Riobamba, Ecuador')
for x in s: print(' '.join(f"{w.word.strip()}@{w.start:.2f}-{w.end:.2f}" for w in x.words))
