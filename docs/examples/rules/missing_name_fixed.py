import maxpylang as mp

patch = mp.MaxPatch()
src, send = patch.place("number", "s tempo")
recv, num = patch.place("r tempo", "number")
patch.connect([src.outs[0], send.ins[0]], [recv.outs[0], num.ins[0]])
patch.save("missing_name")
