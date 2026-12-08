import maxpylang as mp

patch = mp.MaxPatch()
src = patch.place("cycle~ 220")[0]
tap = patch.place("tapin~ 1000")[0]
gain = patch.place("*~ 0.5")[0]
dac = patch.place("ezdac~")[0]
patch.connect([src.outs[0], tap.ins[0]],
              [tap.outs[0], gain.ins[0]],   # tapin~'s outlet only goes to a tapout~
              [gain.outs[0], dac.ins[0]])
patch.save("tap_link")
