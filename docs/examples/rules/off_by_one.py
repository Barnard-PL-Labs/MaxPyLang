import maxpylang as mp

patch = mp.MaxPatch()
mode = patch.place("live.tab")[0]
mode.parameter("Wave", options=["Sine", "Saw", "Square"])
sine, saw, square = patch.place("cycle~ 220", "saw~ 220", "rect~ 220")
pick, dac = patch.place("selector~ 3", "ezdac~")
patch.connect([mode.outs[0], pick.ins[0]],   # live.tab counts from 0, selector~ from 1
              [sine.outs[0], pick.ins[1]], [saw.outs[0], pick.ins[2]], [square.outs[0], pick.ins[3]],
              [pick.outs[0], dac.ins[0]])
patch.save("off_by_one")
