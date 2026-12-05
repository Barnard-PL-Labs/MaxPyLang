"""Tutorial: four oscillators placed in a loop, mixed and sent to the speakers."""
import maxpylang as mp
from maxpylang.objects import cycle_tilde, ezdac_tilde, times_tilde

patch = mp.MaxPatch(verbose=False)

# A chord: one cycle~ per frequency, side by side along the top.
frequencies = [220, 277.18, 329.63, 440]
oscillators = []
for i, freq in enumerate(frequencies):
    patch.set_position(30 + 100 * i, 30)
    oscillators.append(patch.place(cycle_tilde(freq))[0])

# Signal cords into one inlet add up, so scale the sum down before the speakers.
patch.set_position(130, 110)
mix = patch.place(times_tilde(0.2))[0]
patch.set_position(130, 180)
dac = patch.place(ezdac_tilde)[0]

for osc in oscillators:
    patch.connect((osc.outs[0], mix.ins[0]), verbose=False)
patch.connect((mix.outs[0], dac.ins[0]), (mix.outs[0], dac.ins[1]), verbose=False)

patch.save("chord", verbose=False)
