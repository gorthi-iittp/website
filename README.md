# SAMIP logo

Signal Analysis and Medical Image Processing Group, IIT Tirupati.

All text in these files is **converted to outlines**. They do not depend on
IBM Plex Sans being installed anywhere, and they will render identically on
any machine, in any browser, and in print.

## The files

| File | Use |
|------|-----|
| `samip-full-lockup.svg` | Primary. Mark, rule, समीप्, and the group name in full. For letterheads, posters, the top of a deck. |
| `samip-lockup.svg` | Mark alone — SAMIP with the waveform. The everyday version. |
| `samip-wordmark.svg` | SAMIP without the waveform. **Use below about 250px wide**, where the wave flattens to nothing. |
| `samip-mono.svg` | Mark in black, for one-colour printing. |
| `samip-wordmark-mono.svg` | Small form in black. |
| `samip-reverse.svg` | White letters, pale blue wave. For dark slides. Has no background of its own. |
| `samip-gloss.svg` | समीप् alone, cut from the full lockup. Beside the mark in the site header on phones, where the lockup's own two lines are too small to read. Same letterforms, so no Devanagari font is needed on the reader's device. |
| `samip-icon.svg` | Square. The M on a red tile, for a favicon or an avatar. |

## Colours

- Letters `#97222B`
- Waveform `#1B4570`
- On dark backgrounds the wave lifts to `#7FA6D9`, because `#1B4570` disappears
  against black.

The pair was checked for colour-blind separation and both clear 3:1 contrast
on white.

## Rules

**Minimum size.** Below roughly 250px wide, switch to `samip-wordmark.svg`.
The wave's amplitude is about 7% of the cap height, so under that it is a
straight line pretending to be a wave.

**Clear space.** Leave at least the height of the S on every side. The
waveform already extends past the letters; do not crowd it.

**Do not** re-set the word in IBM Plex Sans and expect it to match — the M is
drawn, not typed. Do not stretch, recolour beyond the pairs above, add
effects, or put the mark on a busy photograph.

## How the M was made

The four other letters are IBM Plex Sans Bold, with the typeface's own spacing
(there are no kern pairs for SA, AM, MI or IP, so splitting the word around the
M changes nothing).

The M is drawn to the font's measured values: 1000 units/em, cap height 698,
stem weight 152, occupying exactly x 77–742 within the M's 819 advance. Its
stems therefore match the P's stem, and its crests stop exactly at cap height.

The waveform carries one period across the distance between the M's two stems,
so its crests fall directly beneath them, and its amplitude decays outward from
the centre of the word.
