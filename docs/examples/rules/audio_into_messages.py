import maxpylang as mp

patch = mp.MaxPatch()
osc = patch.place("cycle~ 440")[0]
num = patch.place("flonum")[0]
patch.connect([osc.outs[0], num.ins[0]])   # audio into a number box
patch.save("audio_into_messages")
