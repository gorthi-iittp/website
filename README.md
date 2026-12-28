# website

Code behind pages on <https://subrahmanyamgorthi.weebly.com>.

Each file here builds one page. The Weebly page itself holds only a
container and a script tag; everything else — styles, data, layout —
lives in this repository, so a change is a commit here, not an edit in
Weebly's code box.

## Files

| File | Page | Loaded by |
|------|------|-----------|
| `teaching.js` | Teaching | `teaching.html` |

## How a page is wired

The Weebly page contains an **Embed Code** element with exactly this,
and it never needs to change:

```html
<div id="tp"></div>
<script src="https://gorthi-iittp.github.io/website/teaching.js?v=1"></script>
```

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
