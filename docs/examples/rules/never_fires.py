import maxpylang as mp

patch = mp.MaxPatch()
src, add, out = patch.place("number", "+ 5", "number")
patch.connect([src.outs[0], add.ins[1]],   # only the right inlet is fed
              [add.outs[0], out.ins[0]])
patch.save("never_fires")
