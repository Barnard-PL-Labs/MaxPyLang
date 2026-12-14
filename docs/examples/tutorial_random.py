"""Tutorial: a random patch. Each run picks different ranges; seed it to get the same one back."""
import random

import maxpylang as mp
from maxpylang.objects import metro, number

random.seed(7)  # remove this line for a different patch every run
patch = mp.MaxPatch(verbose=False)

patch.set_position(30, 30)
clock = patch.place(metro(500, active=1))[0]  # @active 1: it ticks as soon as the patch opens

# Five random generators, each with its own range, each shown in a number box below it.
for i in range(5):
    top = random.randint(10, 1000)
    patch.set_position(30 + 90 * i, 100)
    gen = patch.place(f"random {top}")[0]  # a string works for any object
    patch.set_position(30 + 90 * i, 160)
    shown = patch.place(number)[0]
    patch.connect((clock.outs[0], gen.ins[0]), (gen.outs[0], shown.ins[0]), verbose=False)

patch.save("random_numbers", verbose=False)
