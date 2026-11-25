# MaxPyLang: write Max patches in Python, and hear them as you go.
# Change a number (try 180, 0.125 or 0.6), then press Ctrl+Enter.
import maxpylang as mp
from maxpylang.objects import (cycle_tilde, ezdac_tilde, line_tilde, lores_tilde, metro,
                               mtof, random, saw_tilde, tapin_tilde, tapout_tilde)

patch = mp.MaxPatch()

# A note every 180 ms, picked at random from a stack of fourths
clock = patch.place(metro(180, active=1))[0]
pick = patch.place(random(6))[0]
fourths = patch.place("* 5")[0]
note = patch.place("+ 45")[0]
hz = patch.place(mtof)[0]
saw = patch.place(saw_tilde(0))[0]

# Each note is plucked: up in 2 ms, back down over 150 ms
pluck = patch.place("message 1 2 0 150")[0]
env = patch.place(line_tilde(0))[0]
amp = patch.place("*~ 0.")[0]

# A filter that sweeps open and shut every 8 seconds
lfo = patch.place(cycle_tilde(0.125))[0]
span = patch.place("*~ 1200")[0]
center = patch.place("+~ 1500")[0]
filt = patch.place(lores_tilde(0, 0.6))[0]

# An echo 375 ms back, half as loud each time round
mix = patch.place("+~")[0]
rec = patch.place(tapin_tilde(1000))[0]
tap = patch.place(tapout_tilde(375))[0]
fade = patch.place("*~ 0.5")[0]
level = patch.place("*~ 0.15")[0]
out = patch.place(ezdac_tilde)[0]

patch.connect(
    (clock.outs[0], pick.ins[0]),
    (clock.outs[0], pluck.ins[0]),
    (pick.outs[0], fourths.ins[0]),
    (fourths.outs[0], note.ins[0]),
    (note.outs[0], hz.ins[0]),
    (hz.outs[0], saw.ins[0]),
    (pluck.outs[0], env.ins[0]),
    (saw.outs[0], amp.ins[0]),
    (env.outs[0], amp.ins[1]),
    (amp.outs[0], filt.ins[0]),
    (lfo.outs[0], span.ins[0]),
    (span.outs[0], center.ins[0]),
    (center.outs[0], filt.ins[1]),
    (filt.outs[0], mix.ins[0]),
    (mix.outs[0], rec.ins[0]),
    (rec.outs[0], tap.ins[0]),
    (tap.outs[0], fade.ins[0]),
    (fade.outs[0], mix.ins[1]),
    (mix.outs[0], level.ins[0]),
    (level.outs[0], out.ins[0]),
    (level.outs[0], out.ins[1]),
)
patch.save("start")
