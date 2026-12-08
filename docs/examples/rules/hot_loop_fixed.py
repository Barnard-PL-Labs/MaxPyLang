import maxpylang as mp

patch = mp.MaxPatch()
start, a, b, wait, num = patch.place("button", "+ 1", "+ 1", "delay 100", "number")
patch.connect([start.outs[0], a.ins[0]],
              [a.outs[0], b.ins[0]],
              [b.outs[0], wait.ins[0]],   # the delay lets Max breathe between passes
              [wait.outs[0], a.ins[0]],
              [b.outs[0], num.ins[0]])
patch.save("hot_loop")
