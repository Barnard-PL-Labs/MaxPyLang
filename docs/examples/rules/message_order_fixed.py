import maxpylang as mp

patch = mp.MaxPatch()
src, order, double, diff, out = patch.place("number", "t i i", "* 2", "-", "number")
patch.connect([src.outs[0], order.ins[0]],
              [order.outs[1], double.ins[0]],   # trigger fires right to left:
              [double.outs[0], diff.ins[1]],    # first the right inlet is set,
              [order.outs[0], diff.ins[0]],     # then the left inlet answers
              [diff.outs[0], out.ins[0]])
patch.save("message_order")
