import maxpylang as mp

patch = mp.MaxPatch()
env, ramp, osc, amp, dac = patch.place("message 0, 1 40 0 160", "line~", "cycle~ 440", "*~", "ezdac~")
patch.connect([env.outs[0], ramp.ins[0]],   # jump to 0, then ramp up and down in one message
              [osc.outs[0], amp.ins[0]],
              [ramp.outs[0], amp.ins[1]],
              [amp.outs[0], dac.ins[0]])
patch.save("envelope_message")
