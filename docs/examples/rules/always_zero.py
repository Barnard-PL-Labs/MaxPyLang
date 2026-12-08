import maxpylang as mp

patch = mp.MaxPatch()
cc, div, out = patch.place("ctlin", "/ 1000", "flonum")
patch.connect([cc.outs[0], div.ins[0]],   # 0 to 127 divided by 1000, in whole numbers
              [div.outs[0], out.ins[0]])
patch.save("always_zero")
