import maxpylang as mp

patch = mp.MaxPatch()
note, norm, env, osc, amp, dac = patch.place(
    "notein", "/ 127.", "adsr~ 10 100 0.5 200", "cycle~ 440", "*~", "ezdac~")
patch.connect([note.outs[1], norm.ins[0]],   # velocity scaled to 0 to 1
              [norm.outs[0], env.ins[0]],
              [osc.outs[0], amp.ins[0]],
              [env.outs[0], amp.ins[1]],
              [amp.outs[0], dac.ins[0]])
patch.save("envelope_level")
