import maxpylang as mp

patch = mp.MaxPatch()
bend, scale, out = patch.place("bendin", "scale 0 16383 -2. 2.", "flonum")
patch.connect([bend.outs[0], scale.ins[0]],   # bendin sends 0 to 127
              [scale.outs[0], out.ins[0]])
patch.save("scale_input")
