import maxpylang as mp

patch = mp.MaxPatch()
src, low, high, gain_l, gain_r, out = patch.place("plugin~", "live.dial", "live.dial", "*~", "*~", "plugout~")
low.parameter("Gain", 0, 1)
high.parameter("Gain", 0, 1)   # the same name twice
patch.connect([src.outs[0], gain_l.ins[0]], [low.outs[0], gain_l.ins[1]],
              [src.outs[1], gain_r.ins[0]], [high.outs[0], gain_r.ins[1]],
              [gain_l.outs[0], out.ins[0]], [gain_r.outs[0], out.ins[1]])
patch.save("parameter_name.amxd", device_type="audio_effect")
