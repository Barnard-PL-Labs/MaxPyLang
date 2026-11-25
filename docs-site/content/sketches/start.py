# Random notes from a stack of fourths, plucked and filtered.
# Change a number (try 180, 45 or 1800), then press Ctrl+Enter.
import maxpylang as mp

patch = mp.MaxPatch()
clock, pick, step, base, hz, saw = patch.place("metro 180 @active 1", "random 6", "* 5", "+ 45", "mtof", "saw~")
pluck, env, amp = patch.place("message 1 2 0 150", "line~", "*~ 0.")
filt, vol, out = patch.place("lores~ 1800 0.6", "*~ 0.2", "ezdac~")

patch.connect(
    (clock.outs[0], pick.ins[0]), (pick.outs[0], step.ins[0]), (step.outs[0], base.ins[0]),
    (base.outs[0], hz.ins[0]), (hz.outs[0], saw.ins[0]),
    (clock.outs[0], pluck.ins[0]), (pluck.outs[0], env.ins[0]),
    (saw.outs[0], amp.ins[0]), (env.outs[0], amp.ins[1]),
    (amp.outs[0], filt.ins[0]), (filt.outs[0], vol.ins[0]),
    (vol.outs[0], out.ins[0]), (vol.outs[0], out.ins[1]),
)
patch.save("start")
