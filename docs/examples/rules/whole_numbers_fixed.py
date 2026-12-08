import maxpylang as mp

patch = mp.MaxPatch()
msg, scale, out = patch.place("message 0.25", "* 100.", "flonum")   # the point keeps the fraction
patch.connect([msg.outs[0], scale.ins[0]], [scale.outs[0], out.ins[0]])
patch.save("whole_numbers")
