import maxpylang as mp

patch = mp.MaxPatch()
msg, scale, out = patch.place("message 0.25", "* 100", "number")
patch.connect([msg.outs[0], scale.ins[0]],   # * 100 works in whole numbers: 0.25 becomes 0
              [scale.outs[0], out.ins[0]])
patch.save("whole_numbers")
