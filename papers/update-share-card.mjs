import { readFileSync, writeFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const root = new URL("../", import.meta.url);
const slug = "blog/full-attention-layers-can-use-a-single-head-with-token-embeddings-as-value-input.html";
const listing = readFileSync(new URL("data.js", root), "utf8");
const post = runInNewContext(listing + "\nPOSTS").find(entry => entry.slug === slug);
if (!post?.title || !post.blurb) throw new Error("Missing article title or blurb in data.js");

const site = "https://riddlehe.github.io/";
const image = site + "assets/blog/bank-of-values/validation-loss-card.png";
const alt = "Validation loss over the final 20% of training. The red curve for embedding input with a learnable sink stays below the other five models.";
const fields = {
  description: post.blurb,
  "og:type": "article",
  "og:url": site + slug,
  "og:title": post.title,
  "og:description": post.blurb,
  "og:image": image,
  "og:image:alt": alt,
  "og:image:width": "1600",
  "og:image:height": "800",
  "twitter:card": "summary_large_image",
  "twitter:site": "@HeMuyu0327",
  "twitter:title": post.title,
  "twitter:description": post.blurb,
  "twitter:image": image,
  "twitter:image:alt": alt,
};

const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const tags = Object.entries(fields).map(([key, value]) => {
  const attr = key.startsWith("og:") ? "property" : "name";
  return `  <meta ${attr}="${key}" content="${escape(value)}" />`;
}).join("\n");
for (const path of [slug, "blog/bank-of-values.html"]) {
  const page = new URL(path, root);
  const html = readFileSync(page, "utf8");
  const anchor = /^  <meta name="description" [^>]*>$/m;
  if (!anchor.test(html)) throw new Error(`Missing description tag in ${path}`);
  const clean = html.replace(/^  <meta (?:name|property)="([^"]+)" [^>]*>\n/gm,
    (tag, key) => key !== "description" && Object.hasOwn(fields, key) ? "" : tag);
  writeFileSync(page, clean.replace(anchor, () => tags));
}
