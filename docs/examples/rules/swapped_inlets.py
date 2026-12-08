import maxpylang as mp

patch = mp.MaxPatch()
note, switch, gate, a, b = patch.place("notein", "toggle", "gate 2", "number", "number")
patch.connect([note.outs[0], gate.ins[0]],     # pitches into the control inlet
              [switch.outs[0], gate.ins[1]],   # 0 or 1 into the data inlet
              [gate.outs[0], a.ins[0]],
              [gate.outs[1], b.ins[0]])
patch.save("swapped_inlets")
