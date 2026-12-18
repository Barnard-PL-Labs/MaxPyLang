"""
The checks on the messages a cord carries (maxpylang/messagecheck.py): a message its object
has no method for, an object that answers before its right inlet is set, and an object fed
only on its right inlets.

tests/test_max_corpus.py runs the same checks over every patch that ships with Max. This
file covers the rules: what is reported, and what is left alone because it cannot be seen.
"""

import warnings

import pytest

import maxpylang as mp
from maxpylang.messagecheck import message_problems, messages_of, understands


def patch_of(*texts, cords=(), places=None):
    """A patch of these objects, numbered from 1, with cords (source, outlet, destination, inlet)."""
    patch = mp.MaxPatch(verbose=False)
    objs = []
    for index, text in enumerate(texts):
        if places:
            patch.set_position(*places[index])
        objs.append(patch.place(text, verbose=False)[0])
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        for source, outlet, dest, inlet in cords:
            patch.connect([objs[source - 1].outs[outlet], objs[dest - 1].ins[inlet]], verbose=False)
    return patch


def kinds(patch):
    return sorted(problem.kind for problem in message_problems(patch.get_json()["patcher"]))


# ── reading a message box ───────────────────────────────────────────────────────

@pytest.mark.parametrize("text, selectors", [
    ("start", ["start"]),
    ("440", ["int"]),
    ("0.5", ["float"]),
    ("-.5", ["float"]),
    ("60 100", ["list"]),
    ("bang", ["bang"]),
    ("interval 250", ["interval"]),
    ("stop, 0", ["stop", "int"]),
    ("1; pd dsp 1", ["int"]),            # after the semicolon it goes to a receive
    ("set $1", ["set"]),                 # the first word is the message, whatever fills $1
    ("$1 100", [None]),
    ("", []),
])
def test_the_messages_a_message_box_sends(text, selectors):
    assert messages_of(text) == selectors


def test_what_an_object_understands():
    assert understands("metro", "stop") is True
    assert understands("metro", "interval") is True          # an attribute, set by a message
    assert understands("flonum", "razzledazzle") is False
    assert understands("gate", "float") is True
    assert understands("print", "whatever") is True          # it takes anything
    assert understands("toggle", "hidden") is True           # every box has this attribute
    assert understands("no.such.object", "bang") is None
    assert understands("jit.gl.gridshape", "drawto") is None  # its family's methods are elsewhere
    assert understands("outlet", "clear") is None
    assert understands("live.path", "bang") is True          # the page names it `bang, getid`
    assert understands("live.object", "id") is True          # and this one `id nn`
    assert understands("live.dial", "_parameter_range") is True   # on the shared parameters page
    assert understands("counter", "label") is False          # a note on an attribute, not a message
    assert understands("counter", "carryflag") is True


# ── a message with no method ────────────────────────────────────────────────────

def test_a_message_the_object_has_no_method_for():
    patch = patch_of("message razzledazzle", "flonum", cords=[(1, 0, 2, 0)])
    (problem,) = message_problems(patch.get_json()["patcher"])
    assert problem.kind == "message"
    assert "flonum: doesn't understand 'razzledazzle'" in problem.message


@pytest.mark.parametrize("texts, cords", [
    (("message stop", "metro 500"), [(1, 0, 2, 0)]),                  # a method
    (("message interval 250", "metro 500"), [(1, 0, 2, 0)]),          # an attribute
    (("message 440", "cycle~"), [(1, 0, 2, 0)]),                      # an int where a float is taken
    (("message whatever", "print"), [(1, 0, 2, 0)]),                  # takes anything
    (("message whatever", "gate"), [(1, 0, 2, 1)]),                   # a right inlet passes it on
    (("message $1 whatever", "flonum"), [(1, 0, 2, 0)]),              # filled in when it is sent
    (("message whatever", "my.abstraction"), []),                     # nothing to judge
    (("button", "message razzledazzle", "message set stop", "flonum"),
     [(3, 0, 2, 0), (2, 0, 4, 0)]),                                   # the text can be set
])
def test_messages_that_are_understood_or_cannot_be_judged(texts, cords):
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        assert "message" not in kinds(patch_of(*texts, cords=cords))


def test_a_bang_into_an_object_that_takes_no_bang():
    """An outlet Max saves as bang is a known message too."""
    assert understands("mtof", "bang") is False
    patch = patch_of("loadbang", "mtof", cords=[(1, 0, 2, 0)])
    assert kinds(patch) == ["message"]


def test_the_warning_is_a_message_warning_at_save(tmp_path):
    patch = patch_of("message razzledazzle", "flonum", "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0)])
    with pytest.warns(mp.MessageWarning, match="doesn't understand"):
        patch.save(str(tmp_path / "bad"), verbose=False)
    assert issubclass(mp.MessageWarning, mp.GraphWarning)


# ── order ───────────────────────────────────────────────────────────────────────

FAN = [(1, 0, 2, 0), (1, 0, 3, 0), (3, 0, 2, 1), (2, 0, 4, 0)]   # number -> + left, and -> * 2 -> + right


def test_the_left_inlet_is_reached_first_because_of_where_the_boxes_sit():
    """One outlet, two cords: Max sends to the box further right first."""
    wrong = patch_of("number", "+", "* 2", "print", cords=FAN, places=[(100, 50), (300, 200), (100, 120), (300, 260)])
    (problem,) = message_problems(wrong.get_json()["patcher"])
    assert problem.kind == "message order" and "trigger" in problem.message

    right = patch_of("number", "+", "* 2", "print", cords=FAN, places=[(100, 50), (100, 200), (300, 120), (100, 260)])
    assert kinds(right) == []


def test_boxes_that_overlap_side_to_side_are_not_judged():
    patch = patch_of("number", "+", "* 2", "print", cords=FAN, places=[(100, 50), (110, 200), (100, 120), (110, 260)])
    assert kinds(patch) == []


def test_a_trigger_says_the_order_so_nothing_is_reported():
    """`t f f` with the left inlet reached first is how a patch takes a difference."""
    cords = [(1, 0, 2, 0), (2, 1, 3, 0), (2, 0, 3, 1), (3, 0, 4, 0)]
    patch = patch_of("number", "t f f", "-", "print", cords=cords)
    assert kinds(patch) == []


def test_a_path_through_something_that_waits_is_not_judged():
    cords = [(1, 0, 2, 0), (1, 0, 3, 0), (3, 0, 2, 1), (2, 0, 4, 0)]
    patch = patch_of("number", "+", "pipe 100", "print", cords=cords,
                     places=[(100, 50), (300, 200), (100, 120), (300, 260)])
    assert kinds(patch) == []


def test_an_object_fed_only_on_its_right_inlet_never_fires():
    patch = patch_of("number", "+ 1", "print", cords=[(1, 0, 2, 1), (2, 0, 3, 0)])
    (problem,) = message_problems(patch.get_json()["patcher"])
    assert problem.kind == "never fires" and "left" in problem.message

    fed = patch_of("number", "+ 1", "print", "button", cords=[(1, 0, 2, 1), (2, 0, 3, 0), (4, 0, 2, 0)])
    assert kinds(fed) == []


def test_every_inlet_of_pak_is_hot():
    patch = patch_of("number", "pak 0 0", "print", cords=[(1, 0, 2, 1), (2, 0, 3, 0)])
    assert kinds(patch) == []


def test_check_prints_a_messages_line(capsys):
    patch = patch_of("message razzledazzle", "flonum", "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0)])
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        patch.check("graph")
    assert "PatchCheck: messages : 1 message its object does not understand" in capsys.readouterr().out


# ── whole numbers and floats ────────────────────────────────────────────────────

def whole(patch):
    return [p.message for p in message_problems(patch.get_json()["patcher"]) if p.kind == "whole numbers"]


def test_a_dials_zero_to_one_outlet_into_a_whole_number_operator():
    """live.dial's second outlet sends 0 to 1. `* 100` works in whole numbers, so it sees 0 or 1."""
    patch = patch_of("live.dial", "* 100", "print", cords=[(1, 1, 2, 0), (2, 0, 3, 0)])
    (message,) = whole(patch)
    assert "0 to 1" in message and "`* 100.`" in message and "0 or 1" in message

    fixed = patch_of("live.dial", "* 100.", "print", cords=[(1, 1, 2, 0), (2, 0, 3, 0)])
    assert whole(fixed) == []


def test_a_parameters_range_is_followed_to_the_operator():
    patch = patch_of("live.dial", "* 0.5", "> 0", "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0), (3, 0, 4, 0)])
    patch.objs["obj-1"].parameter("Mix", 0, 1)
    (message,) = whole(patch)
    assert "0 to 0.5" in message and "`> 0.`" in message


def test_a_float_in_a_message_box_into_a_whole_number_operator():
    patch = patch_of("message 0.5", "* 2", "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0)])
    assert len(whole(patch)) == 1


@pytest.mark.parametrize("texts, cords", [
    (("flonum", "+ 60", "print"), [(1, 0, 2, 0), (2, 0, 3, 0)]),              # range not known: may be meant
    (("message 0.5", "* 2.", "print"), [(1, 0, 2, 0), (2, 0, 3, 0)]),         # a float operator
    (("message 3", "* 2", "print"), [(1, 0, 2, 0), (2, 0, 3, 0)]),            # a whole number
    (("message 0.5", "* #1", "print"), [(1, 0, 2, 0), (2, 0, 3, 0)]),         # argument filled in later
    (("message 0.5", "int", "print"), [(1, 0, 2, 0), (2, 0, 3, 0)]),          # int says it drops the fraction
])
def test_floats_that_are_kept_or_dropped_on_purpose(texts, cords):
    assert whole(patch_of(*texts, cords=cords)) == []


def test_a_wide_parameter_into_a_whole_number_operator_is_not_reported():
    """A 0 to 127 dial into `+ 60`: dropping the fraction of a note number is usual."""
    patch = patch_of("live.dial", "+ 60", "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0)])
    patch.objs["obj-1"].parameter("Note", 0, 127)
    assert whole(patch) == []


def test_a_scale_with_four_whole_arguments_sends_whole_numbers():
    patch = patch_of("number", "scale 0 127 0 1", "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0)])
    (message,) = whole(patch)
    assert "`scale 0 127 0. 1.`" in message

    for text in ("scale 0 127 0. 1.", "scale 0 1 0 127", "scale 0 127 0 1 1.06", "scale 0 500 0 127"):
        assert whole(patch_of("number", text, "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0)])) == []


# ── what an outlet sends, followed through objects ──────────────────────────────

def said(patch):
    return [p.message for p in message_problems(patch.get_json()["patcher"]) if p.kind == "message"]


@pytest.mark.parametrize("texts, cords, selector", [
    (("button", "mtof"), [(1, 0, 2, 0)], "bang"),                                  # a UI box
    (("number", "message razzledazzle", "flonum"), [(1, 0, 2, 0), (2, 0, 3, 0)],
     "razzledazzle"),                                                              # a message box set off by a number
    (("message razzledazzle $1", "flonum"), [(1, 0, 2, 0)], "razzledazzle"),       # the first word is known
    (("number", "prepend razzledazzle", "flonum"), [(1, 0, 2, 0), (2, 0, 3, 0)], "razzledazzle"),
    (("loadmess razzledazzle", "flonum"), [(1, 0, 2, 0)], "razzledazzle"),
])
def test_a_message_followed_through_the_object_that_sends_it(texts, cords, selector):
    (message,) = said(patch_of(*texts, cords=cords))
    assert f"doesn't understand '{selector}'" in message


@pytest.mark.parametrize("texts, cords", [
    (("number", "prepend set", "message razzledazzle", "flonum"),
     [(1, 0, 2, 0), (2, 0, 3, 0), (3, 0, 4, 0)]),                    # `set 5` rewrites the message box
    (("route a", "message razzledazzle", "flonum"),
     [(1, 0, 2, 0), (2, 0, 3, 0)]),                                  # what route sends is not known
    (("pak slide 0 0", "flonum"), [(1, 0, 2, 0)]),                   # a word first: not a list
    (("number", "prepend $1", "flonum"), [(1, 0, 2, 0), (2, 0, 3, 0)]),
    (("toggle", "metro 500"), [(1, 0, 2, 0)]),                       # a number it takes
    (("message phase $1", "gen~"), [(1, 0, 2, 0)]),                  # a gen param
])
def test_messages_that_cannot_be_followed_or_are_understood(texts, cords):
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        assert said(patch_of(*texts, cords=cords)) == []


# ── found in review of the whole-number check ───────────────────────────────────

RUN = [(1, 0, 2, 0), (2, 0, 3, 0)]


def test_a_float_with_no_fraction_has_nothing_to_lose():
    assert whole(patch_of("message 440.", "* 2", "print", cords=RUN)) == []
    assert len(whole(patch_of("message 440.5", "* 2", "print", cords=RUN))) == 1


def test_operators_that_are_always_whole_get_no_advice_that_cannot_help():
    """`>> 1.` is still a whole-number shift, so writing the point changes nothing."""
    for text in (">> 1", "&& 1", "& 3", "|| 0"):
        assert whole(patch_of("message 0.5", text, "print", cords=RUN)) == []


def test_a_comparison_compares_by_its_argument_and_sends_a_whole_number():
    assert len(whole(patch_of("message 0.5", "> 0", "print", cords=RUN))) == 1
    assert whole(patch_of("message 0.5", "> 0.", "print", cords=RUN)) == []
    # the 0 or 1 it sends is whole, so the next operator has nothing to drop
    cords = [(1, 0, 2, 0), (2, 0, 3, 0), (3, 0, 4, 0)]
    assert whole(patch_of("message 0.5", "> 0.2", "* 100", "print", cords=cords)) == []


def test_every_whole_number_left_is_named():
    patch = patch_of("live.dial", "* 10", "print", cords=RUN)
    patch.objs["obj-1"].parameter("Amount", 0, 2)
    assert "all it sees is 0, 1 or 2" in whole(patch)[0]
    (message,) = whole(patch_of("number", "scale 0 127 -1 1", "print", cords=RUN))
    assert "all it sends is -1, 0 or 1" in message


def test_a_scale_to_a_single_value_and_a_number_past_a_float_are_left_alone():
    assert whole(patch_of("number", "scale 0 127 0 0", "print", cords=RUN)) == []
    assert whole(patch_of("message 1e400", "* 2", "print", cords=RUN)) == []


def test_a_parameter_range_that_overflows_is_left_alone():
    patch = patch_of("live.dial", "mtof", "* 2", "print", cords=[(1, 0, 2, 0), (2, 0, 3, 0), (3, 0, 4, 0)])
    patch.objs["obj-1"].parameter("Freq", 20, 20000)
    assert whole(patch) == []


def test_a_parameter_block_with_no_type_is_a_float():
    patch = patch_of("live.dial", "* 100", "print", cords=RUN)
    patch.objs["obj-1"].parameter("Mix", 0, 1)
    del patch.objs["obj-1"]._dict["box"]["saved_attribute_attributes"]["valueof"]["parameter_type"]
    assert len(whole(patch)) == 1


# ── note-offs into poly~, and a play~ that is only stopped ─────────────────────

def test_notes_with_note_offs_sent_to_poly_as_note():
    # notein -> pack -> prepend note -> poly~: the note-off goes to a free voice
    patch = patch_of("notein", "pack 0 0", "prepend note", "poly~ voice 8",
                     cords=[(1, 0, 2, 0), (1, 1, 2, 1), (2, 0, 3, 0), (3, 0, 4, 0)])
    assert "note off" in kinds(patch)


@pytest.mark.parametrize("texts, cords", [
    # midinote sends the note-off to the voice that has the pitch
    (("notein", "pack 0 0", "prepend midinote", "poly~ voice 8"), [(1, 0, 2, 0), (1, 1, 2, 1), (2, 0, 3, 0), (3, 0, 4, 0)]),
    # stripnote takes the note-offs out before they get there
    (("notein", "stripnote", "pack 0 0", "prepend note", "poly~ voice 8"),
     [(1, 0, 2, 0), (1, 1, 2, 1), (2, 0, 3, 0), (2, 1, 3, 1), (3, 0, 4, 0), (4, 0, 5, 0)]),
    # a number box has no note-offs: poly~'s own help patch does this
    (("number", "prepend note", "poly~ voice 8"), [(1, 0, 2, 0), (2, 0, 3, 0)]),
])
def test_note_messages_that_reach_the_right_voice(texts, cords):
    assert "note off" not in kinds(patch_of(*texts, cords=cords))


def test_a_play_that_is_only_sent_zero_never_starts():
    patch = patch_of("button", "message 0", "play~ snd", cords=[(1, 0, 2, 0), (2, 0, 3, 0)])
    assert "never plays" in kinds(patch)


@pytest.mark.parametrize("texts, cords", [
    (("button", "message start", "play~ snd"), [(1, 0, 2, 0), (2, 0, 3, 0)]),
    (("button", "message 1", "play~ snd"), [(1, 0, 2, 0), (2, 0, 3, 0)]),
    (("toggle", "play~ snd"), [(1, 0, 2, 0)]),                              # a toggle sends 1 as well as 0
    (("message 0", "message start 500", "play~ snd"), [(1, 0, 3, 0), (2, 0, 3, 0)]),         # stop and start both there
])
def test_a_play_that_something_starts(texts, cords):
    assert "never plays" not in kinds(patch_of(*texts, cords=cords))
