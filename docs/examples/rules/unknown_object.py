import maxpylang as mp

patch = mp.MaxPatch()
osc = patch.place("cycel~ 440")[0]   # a typo for cycle~
dac = patch.place("ezdac~")[0]
patch.save("unknown_object")
