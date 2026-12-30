# website

Code behind pages on <https://subrahmanyamgorthi.weebly.com>.

Each file here builds one page. The Weebly page itself holds only a
container and a script tag; everything else — styles, data, layout —
lives in this repository, so a change is a commit here, not an edit in
Weebly's code box.

## Files

| File | Page | Loaded by |
|------|------|-----------|
| `home.js` | Home | `index.html` |
| `cv.js` | CV | `cv.html` |
| `publications.js` | Publications | `publications.html` |
| `bib.js` | &mdash; | BibTeX parser and IEEE formatter, used by `publications.js` |
| `publications.bib` | &mdash; | every paper; the source of truth for the list |
| `pdfs/` | &mdash; | full-text PDFs that used to live on Weebly |
| `teaching.js` | Teaching | `teaching.html` |
| `research.js` | Research | `research.html` |
| `demos.js` | Teaching Demos | `teaching-demos.html` |
| `members.js` | Group Members | `group-members.html` |
| `funding.js` | Funding | `awards.html` |
| `contact.js` | Contact (address block only) | `contact.html` |
| `header.js` | the banner at the top of **every** page | all pages |
| `logo/` | &mdash; | the SAMIP marks, used by `header.js` |
| `img/` | &mdash; | photographs, used by `home.js` |

## The header

`header.js` draws the SAMIP lockup that heads every page. Put these two lines
at the top of a page, in their own Embed Code element above everything else:

```html
<div id="sg-header"></div>
<script src="https://gorthi-iittp.github.io/website/header.js?v=1"></script>
```

Edit `header.js` once and every page follows. The logo URLs live only in this
file &mdash; nowhere else refers to `logo/` directly.

**A page that already has its own script does not need those two lines.**
`home.js`, `cv.js`, `publications.js`, `teaching.js`, `research.js`,
`demos.js`, `members.js`, `funding.js` and `contact.js` all pull
`header.js` in by themselves, so those pages carry one embed each, not two. Each has a `HEADER`
variable holding the address; set it to `''` to leave the header off that page.
If both are embedded on a page the header is still drawn once, so nothing
breaks either way.

## How a page is wired

The Weebly page contains an **Embed Code** element with exactly this,
and it never needs to change:

```html
<div id="tp"></div>
<script src="https://gorthi-iittp.github.io/website/teaching.js?v=1"></script>
```

and the Research page:

```html
<div id="rp"></div>
<script src="https://gorthi-iittp.github.io/website/research.js?v=1"></script>
```

Each page uses its own container id — `tp` for teaching, `rp` for research.

## The logo

`logo/` holds the SAMIP marks as SVG, with all text converted to outlines, so
they need no fonts installed. `logo/README.md` covers minimum size, clear
space, the colour pairs and what not to do. They are served directly, e.g.
<https://gorthi-iittp.github.io/website/logo/samip-lockup.svg>, so they can be
used in slides and documents by URL as well as by download.

## Updating

1. Open the file here and click the pencil icon.
2. Edit the data block near the top. Each file explains, in its own
   header comment, what to change and when.
3. Commit. The live page follows within a minute or two.

Every commit is a restore point — use the file's **History** to see or
undo any past change.

### Two checks after a commit

- **Load the live page once.** A missing comma or quote blanks the whole
  section. Press F12; the Console tab names the line.
- **No change visible?** The browser cached the old file. Bump `?v=1` to
  `?v=2` in the Weebly embed.

## Notes

- This repository must stay **public** — GitHub Pages does not serve
  from private repositories on a free account.
- Its whole history is public and permanent. Never commit exam papers,
  solutions, unreleased material, or anything with student names or
  marks; deleting a file later does not remove it from earlier commits.
- Links inside the page data that start with `/` (such as
  `/medical-imaging.html`) resolve against the Weebly site, not against
  GitHub. That is intended.
