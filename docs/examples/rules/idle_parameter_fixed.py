import maxpylang as mp

patch = mp.MaxPatch()
src, drive, shape, clip, out = patch.place("plugin~", "live.dial", "*~", "clip~ -1. 1.", "plugout~")
drive.parameter("Drive", 1, 8)
patch.connect([src.outs[0], shape.ins[0]], [drive.outs[0], shape.ins[1]],
              [shape.outs[0], clip.ins[0]], [clip.outs[0], out.ins[0]], [clip.outs[0], out.ins[1]])
patch.save("idle_parameter.amxd", device_type="audio_effect")
