import maxpylang as mp

patch = mp.MaxPatch()
msg, pitch, num = patch.place("message reset", "mtof", "flonum")
patch.connect([msg.outs[0], pitch.ins[0]],   # mtof has no method for "reset"
              [pitch.outs[0], num.ins[0]])
patch.save("message")
