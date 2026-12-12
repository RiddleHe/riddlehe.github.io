# Attached papers

`bank-of-values.pdf` is synced from the dedicated LaTeX project at
`/hdd/mh3897/icml27`. Edit that project's `manuscript.md`, then run:

```bash
uv run /hdd/mh3897/icml27/build.py
```

The command compiles `/hdd/mh3897/icml27/paper.pdf` and copies it here,
along with the matching generated `blog/full-attention-layers-can-use-a-single-head-with-token-embeddings-as-value-input.html` in this checkout.
After syncing the article, run `node papers/update-share-card.mjs` from the
site root to apply its share image and the current title and blurb from
`data.js`. Run the same command when changing its listing. Publish the PDF
and HTML together through the existing GitHub Pages workflow.
