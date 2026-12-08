import maxpylang as mp

patch = mp.MaxPatch()
noise, add, tap_in, tap_out, mul, dac = patch.place(
    "noise~", "+~", "tapin~ 100", "tapout~ 20", "*~ 0.9", "ezdac~")
patch.connect([noise.outs[0], add.ins[0]],
              [add.outs[0], tap_in.ins[0]],
              [tap_in.outs[0], tap_out.ins[0]],   # 20 ms of delay in the loop
              [tap_out.outs[0], mul.ins[0]],
              [mul.outs[0], add.ins[1]],
              [add.outs[0], dac.ins[0]])
patch.save("audio_feedback")
