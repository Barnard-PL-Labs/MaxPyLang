import maxpylang as mp

voice = mp.MaxPatch()
note, pitch, osc, out = voice.place("in 1", "mtof", "cycle~", "out~ 1")
voice.connect([note.outs[0], pitch.ins[0]], [pitch.outs[0], osc.ins[0]], [osc.outs[0], out.ins[0]])
voice.save("voice")

patch = mp.MaxPatch()
poly = patch.place(mp.MaxObject("poly~ voice 4", abstraction=True, inlets=1, outlets=1))[0]
keys, notes, route, dac = patch.place("notein", "pack 0 0", "prepend midinote", "ezdac~")
patch.connect([keys.outs[0], notes.ins[0]], [keys.outs[1], notes.ins[1]],
              [notes.outs[0], route.ins[0]],   # "midinote" hands each note to a free voice
              [route.outs[0], poly.ins[0]],
              [poly.outs[0], dac.ins[0]])
patch.save("voice_patch")
