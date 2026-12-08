"""An instrument's output
plugout~ is a Max for Live device's audio output: its left and right inlets go to the track in Live. Here a metro plays a short arpeggio on a triangle wave, saved as an instrument device. A note played on the track moves the arpeggio to start on it.
"""
import maxpylang as mp
from maxpylang.objects import counter, metro, mtof, notein, plugout_tilde, tri_tilde

patch = mp.MaxPatch()
clock = patch.place(metro(180, active=1))[0]
step = patch.place(counter(0, 3))[0]
chord = patch.place("* 4")[0]                 # 0, 4, 8, 12: an augmented arpeggio
up = patch.place("+ 57")[0]
keys = patch.place(notein)[0]                 # a note from Live sets the root
hz = patch.place(mtof)[0]
osc = patch.place(tri_tilde)[0]
quiet = patch.place("*~ 0.2")[0]
out = patch.place(plugout_tilde)[0]           # left and right, to the track

patch.connect(
    (clock.outs[0], step.ins[0]), (step.outs[0], chord.ins[0]), (chord.outs[0], up.ins[0]),
    (keys.outs[0], up.ins[1]),
    (up.outs[0], hz.ins[0]), (hz.outs[0], osc.ins[0]), (osc.outs[0], quiet.ins[0]),
    (quiet.outs[0], out.ins[0]), (quiet.outs[0], out.ins[1]),
)
patch.save("arpeggio.amxd", device_type="instrument")
