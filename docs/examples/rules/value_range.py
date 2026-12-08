import maxpylang as mp

patch = mp.MaxPatch()
src, cutoff, res, filt, clip, out = patch.place(
    "plugin~", "live.dial", "live.dial", "lores~", "clip~ -1. 1.", "plugout~")
cutoff.parameter("Cutoff", 40, 18000, unit="hertz")
res.parameter("Resonance", 40, 18000)   # lores~'s resonance inlet takes 0 to 1
patch.connect([src.outs[0], filt.ins[0]], [cutoff.outs[0], filt.ins[1]], [res.outs[0], filt.ins[2]],
              [filt.outs[0], clip.ins[0]], [clip.outs[0], out.ins[0]], [clip.outs[0], out.ins[1]])
patch.save("value_range.amxd", device_type="audio_effect")
