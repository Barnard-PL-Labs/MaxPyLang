"""Tutorial: save a patch, load it back, add to it, and save it under a new name."""
import maxpylang as mp
from maxpylang.objects import metro, print_

# A patch to start from: a metro, saved as ticks.maxpat.
first = mp.MaxPatch(verbose=False)
first.place(metro(250, active=1))  # @active 1: it ticks as soon as the patch opens
first.save("ticks", verbose=False, check=False)

# Load it, find the metro by name, and print its ticks in the Max console.
patch = mp.MaxPatch(load_file="ticks.maxpat", verbose=False)
clock = next(obj for obj in patch.objs.values() if obj.name == "metro")
log = patch.place(print_("tick"))[0]
patch.connect((clock.outs[0], log.ins[0]), verbose=False)

patch.save("ticks_logged", verbose=False)
