import maxpylang as mp

patch = mp.MaxPatch()
cam, expr, win = patch.place("jit.grab @automatic 1", "jit.expr @expr in[0]*2.", "jit.pwindow")
patch.connect([cam.outs[0], expr.ins[0]], [expr.outs[0], win.ins[0]])
patch.save("expression")
