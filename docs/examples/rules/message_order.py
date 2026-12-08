import maxpylang as mp

patch = mp.MaxPatch()
patch.set_position(30, 30)
src = patch.place("number")[0]
patch.set_position(30, 90)
double = patch.place("* 2")[0]
patch.set_position(200, 150)
diff = patch.place("-")[0]                 # sits right of * 2, so Max feeds it first
patch.set_position(200, 210)
out = patch.place("number")[0]
patch.connect([src.outs[0], diff.ins[0]],
              [src.outs[0], double.ins[0]],
              [double.outs[0], diff.ins[1]],
              [diff.outs[0], out.ins[0]])
patch.save("message_order")
