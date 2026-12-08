import maxpylang as mp

patch = mp.MaxPatch()
start, a, b, num = patch.place("button", "+ 1", "+ 1", "number")
patch.connect([start.outs[0], a.ins[0]],
              [a.outs[0], b.ins[0]],
              [b.outs[0], a.ins[0]],   # back into the first + 1's hot inlet
              [b.outs[0], num.ins[0]])
patch.save("hot_loop")
