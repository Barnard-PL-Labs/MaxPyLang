import maxpylang as mp

patch = mp.MaxPatch()
osc, clip, out = patch.place("cycle~ 440", "clip~ -1. 1.", "plugout~")
patch.connect([osc.outs[0], clip.ins[0]], [clip.outs[0], out.ins[0]], [clip.outs[0], out.ins[1]])
patch.save("device_contract.amxd", device_type="audio_effect")   # an effect with no plugin~
