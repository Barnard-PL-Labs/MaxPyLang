import maxpylang as mp

patch = mp.MaxPatch()
clock = patch.place("metro 500 @active 1 @interval 250")[0]
out = patch.place("button")[0]
patch.connect((clock.outs[0], out.ins[0]))
patch.save("attribute")
