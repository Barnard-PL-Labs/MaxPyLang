import maxpylang as mp

patch = mp.MaxPatch()
src, out, dial = patch.place("plugin~", "plugout~", "live.dial")
dial.parameter("Drive", 0, 1)   # wired to nothing
patch.connect([src.outs[0], out.ins[0]], [src.outs[1], out.ins[1]])
patch.save("idle_parameter.amxd", device_type="audio_effect")
