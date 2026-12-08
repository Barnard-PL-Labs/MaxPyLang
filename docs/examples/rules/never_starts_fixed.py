import maxpylang as mp

patch = mp.MaxPatch()
clock, count, out = patch.place("metro 250 @active 1", "counter 8", "number")
patch.connect([clock.outs[0], count.ins[0]], [count.outs[0], out.ins[0]])
patch.save("never_starts")
