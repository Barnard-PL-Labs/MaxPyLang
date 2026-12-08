import maxpylang as mp

patch = mp.MaxPatch()
src, tap_in, tap_out, dac = patch.place("cycle~ 220", "tapin~ 1000", "tapout~ 250", "ezdac~")
patch.connect([src.outs[0], tap_in.ins[0]],
              [tap_in.outs[0], tap_out.ins[0]],
              [tap_out.outs[0], dac.ins[0]])
patch.save("no_delay_line")
