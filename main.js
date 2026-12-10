// Render homepage links, repositories, and papers from data.js.
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const bulletList = (items) =>
  `<ul class="bullets">${items.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;

function repoEntry(repo) {
  return `
    <article class="repo">
      <header>
        <span class="meta">${esc(repo.owner)}</span>
        <h3><a href="${esc(repo.url)}" target="_blank" rel="noopener">${esc(repo.name)}</a></h3>
        <span class="metric">${repo.stars} stars</span>
      </header>
      ${bulletList(repo.bullets)}
    </article>`;
}

function paperEntry(paper) {
  const venue = [paper.venue, paper.status].filter(Boolean).join(" · ");
  return `
    <article class="paper">
      <a href="${esc(paper.url)}" target="_blank" rel="noopener">
        <div class="thumb"><img src="${esc(paper.thumb)}" alt="" loading="lazy" /></div>
        <div class="paper-meta meta">
          <span>${esc(venue)}</span>
          ${paper.cited > 0 ? `<span>${paper.cited} citations</span>` : ""}
        </div>
        <h3>${esc(paper.title)}</h3>
      </a>
      ${bulletList(paper.bullets)}
    </article>`;
}

function profileLinks(profile) {
  return [
    `<a href="${esc(profile.resume)}" target="_blank" rel="noopener">Résumé</a>`,
    `<a href="mailto:${esc(profile.email)}">Email</a>`,
    `<a href="${esc(profile.x)}" target="_blank" rel="noopener">X</a>`,
    `<a href="${esc(profile.github)}" target="_blank" rel="noopener">GitHub <span>(${profile.githubStars} stars)</span></a>`,
    `<a href="${esc(profile.scholar)}" target="_blank" rel="noopener">Scholar <span>(${profile.citations} citations)</span></a>`,
  ].join("");
}

document.getElementById("profile-links").innerHTML = profileLinks(PROFILE);
document.getElementById("repos").innerHTML = REPOS.map(repoEntry).join("");
document.getElementById("papers").innerHTML = PAPERS.map(paperEntry).join("");
