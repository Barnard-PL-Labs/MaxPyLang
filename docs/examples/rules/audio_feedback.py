import maxpylang as mp

patch = mp.MaxPatch()
noise, add, mul, dac = patch.place("noise~", "+~", "*~ 0.9", "ezdac~")
patch.connect([noise.outs[0], add.ins[0]],
              [add.outs[0], mul.ins[0]],
              [mul.outs[0], add.ins[1]],   # back into +~ with no delay
              [add.outs[0], dac.ins[0]])
patch.save("audio_feedback")
