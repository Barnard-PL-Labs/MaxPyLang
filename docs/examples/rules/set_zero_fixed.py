import maxpylang as mp

patch = mp.MaxPatch()
buf, go, rewind, speed, player, dac = patch.place(
    "buffer~ loop loop.wav", "toggle", "message 0", "sig~ 1", "groove~ loop", "ezdac~")
patch.connect([go.outs[0], speed.ins[0]],
              [rewind.outs[0], player.ins[0]],   # a number jumps to that point, in ms
              [speed.outs[0], player.ins[0]],
              [player.outs[0], dac.ins[0]])
patch.save("set_zero")
