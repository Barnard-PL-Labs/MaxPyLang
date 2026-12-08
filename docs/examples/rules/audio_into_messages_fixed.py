import maxpylang as mp

patch = mp.MaxPatch()
osc = patch.place("cycle~ 440")[0]
snap = patch.place("snapshot~ 100")[0]   # samples the audio as a number every 100 ms
num = patch.place("flonum")[0]
patch.connect([osc.outs[0], snap.ins[0]], [snap.outs[0], num.ins[0]])
patch.save("audio_into_messages")
