# SAMIP logo

Signal Analysis and Medical Image Processing Group, IIT Tirupati.

All text in these files is **converted to outlines**. They do not depend on
IBM Plex Sans being installed anywhere, and they render identically on any
machine, in any browser, and in print.

## The files

### The symbol

| File | Use |
|------|-----|
| `samip-icon.svg` | The symbol alone. Favicon, avatar, GitHub profile, anywhere square. Holds at 24px. |
| `samip-icon-mono.svg` | In black, for one-colour printing. |
| `samip-icon-reverse.svg` | In white, for dark backgrounds. |
| `samip-icon-navy.svg` | All navy, for when crimson clashes with its surroundings. |

### The name

| File | Use |
|------|-----|
| `samip-wordmark.svg` | SAMIP alone, no symbol. When the symbol already appears nearby, or space is tight. |
| `samip-wordmark-mono.svg` | In black. |
| `samip-wordmark-reverse.svg` | In white. |

### Symbol and name together

| File | Use |
|------|-----|
| `samip-lockup.svg` | **Primary.** Symbol and name side by side. The everyday version. |
| `samip-lockup-mono.svg` | In black, for one-colour printing. |
| `samip-lockup-reverse.svg` | In white, for dark slides. Has no background of its own. |
| `samip-lockup-stacked.svg` | Symbol above the name, for square and portrait spaces: a poster corner, a badge, a slide. |
| `samip-full-lockup.svg` | Symbol, name, rule, समीप and the group name in full. Letterheads, posters, the title slide of a deck. |
| `samip-gloss.svg` | समीप alone. Used beside the symbol in the site header on phones, where the full lockup's two lines are too small to read. |

## Colours

- Crimson `#97222B` — the name, and the sinusoid inside the symbol
- Navy `#1B4570` — the symbol's arcs, and the expansion text

Both clear 3:1 contrast on white and were checked for colour-blind separation.
Navy on crimson measures 1.21:1 and must never be used: in the symbol the two
colours only ever sit side by side, never one on the other.

## The symbol

Two arcs of one circle, radius 42 in a 100×100 box, one above and one below,
each spanning 132° and leaving the sides open. Between them, one full period of
a sinusoid, x from 23 to 77, amplitude 9.5. Every stroke is 11 units with round
caps; nothing overlaps, and the sinusoid clears the arcs by four units.

It reads as a scanner: the source above and the detector below, opposite each
other on a circular orbit, with the subject between them. The sinusoid is the
trace a single point makes in the sinogram as the gantry turns.

The arcs are navy and the sinusoid crimson, which is the reverse of the name's
colouring. That is deliberate — red draws the eye first, and what should draw it
is the signal rather than the machine.

### What the symbol cannot do

**The two arcs must stay identical.** Their sameness is what makes them two
points on one orbit rather than two unrelated curves. Colouring them differently
breaks the orbit; so does making one longer than the other, which turns the mark
into a lid on a bowl. Both were tried.

Three further readings it was drawn to avoid, each of which an earlier version
had: a **closed ring** reads as a prohibition sign; arcs at **left and right**
read as parentheses, `( ~ )`; and a sinusoid **extending past the arcs** puts
the subject outside the machine.

If the source and detector need distinguishing, do it in the caption. The mark
cannot carry it.

## The name

IBM Plex Sans Bold, letters unaltered.

An earlier version replaced the M with a drawn curve, and ran a damped sinusoid
beneath the word. Both were dropped once the symbol existed: the name no longer
had to carry the distinctiveness on its own, and the symbol's sinusoid made the
underline a second wave saying the same thing. What is left is a symbol that
carries the idea and a name that is simply the name.

## समीप

Sanskrit for *near*, which the acronym puns on. Written **समीप**, with no
virāma, in IBM Plex Sans Devanagari **Bold** — the same weight as the Latin.
An earlier version used SemiBold, which read a step light beside Plex Bold and
was most obvious when the gloss appeared on its own. An earlier version used समीप् to force the reading *samīp*, but that is
not how the word is written in either language: Hindi deletes the final schwa by
itself, so समीप already reads *samīp*, while Sanskrit reads it *samīpa*. The
halant served neither, and hung below the baseline as a descender nothing else
in the lockup had.

## The full lockup's spacing

The rule spans whichever of the two blocks is taller, so neither the gloss above
nor the descenders of *Group* below can overhang it, and it is then extended at
each end by its own corner radius of 11 units. That is not padding for its own
sake: with rounded ends the rule only reaches full width 11 units in, so an end
flush with the flat शिरोरेखा beside it reads as falling short. The extension puts
the rule's full-width section level with the content. The text block is centred
by measuring what it actually occupies, not by estimating from type sizes — an
earlier version estimated, was 80 units short, and let the text poke past the
rule at both ends.

The gap left of the rule is 218 units and the gap right of it 190. That
asymmetry is deliberate: the P presents a flat vertical stem to the rule, which
reads tighter than the varied left edges of स and S opposite it at the same
distance. The nominal gaps being equal is what makes it look wrong.

## Rules

**Minimum size.** The symbol holds to 24px. The full lockup needs about 420px
before its two lines of expansion become unreadable; below that use
`samip-lockup.svg`, and below about 150px the symbol alone.

**Clear space.** Leave at least the height of the S on every side.

**Use the files as supplied; do not reassemble the lockup by hand.** In
particular समीप is a gloss on the name and belongs inside the full lockup,
beside the expansion it shares a block with. Lifting it out on its own — into a
slide footer, a poster corner — leaves a Sanskrit word floating with nothing to
explain it. The one exception is `samip-gloss.svg`, which exists for the site
header on phones, where it sits directly beside the symbol.

**Do not** stretch, recolour beyond the pair above, add effects, place the mark
on a busy photograph, or redraw the symbol's arcs unequally.
