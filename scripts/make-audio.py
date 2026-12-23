# Original soundtrack for the showreel: soft synth chords, a plucked "code" arpeggio, light beat and typing clicks.
import subprocess, wave
from pathlib import Path
import numpy as np

root = Path(__file__).resolve().parent.parent
video = root / 'public/videos/showreel.mp4'
length = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(video)]))
sr, beat = 44100, 60 / 100
mix = np.zeros(int(sr * length))
rng = np.random.default_rng(3)

def add(at, sound):
    i = int(at * sr)
    n = min(len(sound), len(mix) - i)
    if n > 0:
        mix[i:i + n] += sound[:n]

def t(sec):
    return np.arange(int(sec * sr)) / sr

hz = lambda note: 440 * 2 ** ((note - 69) / 12)
chords = [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]]  # Am F C G
bar = beat * 4
for b in range(int(length / bar) + 1):
    chord = chords[b % 4]
    x = t(bar)
    env = np.minimum(1, x / 0.4) * np.minimum(1, (bar - x) / 0.5)
    add(b * bar, sum(np.sin(2 * np.pi * hz(n) * x) + 0.3 * np.sin(4 * np.pi * hz(n) * x) for n in chord) * env * 0.05)
    add(b * bar, np.sin(2 * np.pi * hz(chord[0] - 24) * x) * env * 0.14)
    for k in range(8):  # arpeggio
        x = t(0.3)
        add(b * bar + k * beat / 2, np.sin(2 * np.pi * hz(chord[[0, 1, 2, 1][k % 4]] + 12) * x) * np.exp(-x * 14) * 0.13)

for k in range(int(length / beat)):
    x = t(0.18)
    add(k * beat, np.sin(2 * np.pi * (50 * x + 3 * (1 - np.exp(-x * 30)))) * np.exp(-x * 18) * 0.3)
    x = t(0.04)
    add(k * beat + beat / 2, np.diff(rng.standard_normal(len(x) + 1)) * np.exp(-x * 110) * 0.05)

at = 0.2
while at < 3:  # keyboard typing over the title
    x = t(0.02)
    add(at, rng.standard_normal(len(x)) * np.exp(-x * 320) * 0.12)
    at += rng.uniform(0.07, 0.17)

fade = np.minimum(1, np.minimum(np.arange(len(mix)) / (sr * 0.3), (len(mix) - np.arange(len(mix))) / (sr * 1.5)))
mix = mix * fade
mix = mix / np.abs(mix).max() * 0.8

wav, out = video.with_suffix('.wav'), video.with_name('with-audio.mp4')
with wave.open(str(wav), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(video), '-i', str(wav), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', str(out)], check=True)
out.replace(video)
wav.unlink()
