import maxpylang as mp

patch = mp.MaxPatch()
osc, gain, dac = patch.place("cycle~ 440", "*~ 0.2", "ezdac~")
patch.connect([osc.outs[0], gain.ins[0]], [gain.outs[0], dac.ins[0]], [gain.outs[0], dac.ins[1]])
patch.save("dead_output")
