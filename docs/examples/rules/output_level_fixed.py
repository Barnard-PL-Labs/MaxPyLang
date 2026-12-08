import maxpylang as mp

patch = mp.MaxPatch()
src, osc, clip, out = patch.place("plugin~", "cycle~ 220", "clip~ -1. 1.", "plugout~")
patch.connect([src.outs[0], clip.ins[0]],
              [osc.outs[0], clip.ins[0]],
              [clip.outs[0], out.ins[0]],
              [src.outs[1], out.ins[1]])
patch.save("output_level.amxd", device_type="audio_effect")
