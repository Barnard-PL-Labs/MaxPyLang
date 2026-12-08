import maxpylang as mp

patch = mp.MaxPatch()
note, env, osc, amp, dac = patch.place("notein", "adsr~ 10 100 0.5 200", "cycle~ 440", "*~", "ezdac~")
patch.connect([note.outs[1], env.ins[0]],   # velocity, 0 to 127, as the envelope's level
              [osc.outs[0], amp.ins[0]],
              [env.outs[0], amp.ins[1]],
              [amp.outs[0], dac.ins[0]])
patch.save("envelope_level")
