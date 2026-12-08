import maxpylang as mp

patch = mp.MaxPatch()
src, osc, out = patch.place("plugin~", "cycle~ 220", "plugout~")
patch.connect([src.outs[0], out.ins[0]],
              [osc.outs[0], out.ins[0]],   # two full-scale signals add to twice full scale
              [src.outs[1], out.ins[1]])
patch.save("output_level.amxd", device_type="audio_effect")
