import maxpylang as mp

patch = mp.MaxPatch()
src, ring, osc, clip, out = patch.place("plugin~", "*~", "cycle~ 440", "clip~ -1. 1.", "plugout~")
patch.connect([src.outs[0], ring.ins[0]], [osc.outs[0], ring.ins[1]],
              [ring.outs[0], clip.ins[0]], [clip.outs[0], out.ins[0]], [clip.outs[0], out.ins[1]])
patch.save("device_contract.amxd", device_type="audio_effect")
