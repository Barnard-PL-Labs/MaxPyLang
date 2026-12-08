import maxpylang as mp

patch = mp.MaxPatch()
osc, gain = patch.place("cycle~ 440", "*~ 0.2")
patch.connect([osc.outs[0], gain.ins[0]])   # gain goes nowhere
patch.save("dead_output")
