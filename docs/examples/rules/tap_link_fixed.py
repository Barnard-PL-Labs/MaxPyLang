import maxpylang as mp

patch = mp.MaxPatch()
src = patch.place("cycle~ 220")[0]
tap_in = patch.place("tapin~ 1000")[0]
tap_out = patch.place("tapout~ 250")[0]
gain = patch.place("*~ 0.5")[0]
dac = patch.place("ezdac~")[0]
patch.connect([src.outs[0], tap_in.ins[0]],
              [tap_in.outs[0], tap_out.ins[0]],
              [tap_out.outs[0], gain.ins[0]],
              [gain.outs[0], dac.ins[0]])
patch.save("tap_link")
