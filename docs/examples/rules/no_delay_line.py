import maxpylang as mp

patch = mp.MaxPatch()
tap = patch.place("tapout~ 250")[0]   # no tapin~ feeds it
dac = patch.place("ezdac~")[0]
patch.connect([tap.outs[0], dac.ins[0]])
patch.save("no_delay_line")
