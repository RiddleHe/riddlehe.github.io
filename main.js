// Render homepage links, repositories, and papers from data.js.
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const bulletList = (items) =>
  `<ul class="bullets">${items.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;

const metricPaths = {
  stars: "M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.35l-5.8 3.05 1.1-6.47-4.7-4.58 6.5-.95z",
  citations: "M12 6.1C9.4 4.3 5.8 4 2.5 4.6v14c3.3-.6 6.9-.3 9.5 1.5 2.6-1.8 6.2-2.1 9.5-1.5v-14c-3.3-.6-6.9-.3-9.5 1.5zm0 0v14",
};

function metric(count, unit) {
  const label = count === 1 ? unit.slice(0, -1) : unit;
  return `<span class="metric" title="${count} ${label}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${metricPaths[unit]}" /></svg>
    <span>${count}<span class="sr-only"> ${label}</span></span>
  </span>`;
}

function repoEntry(repo) {
  return `
    <article class="repo">
      <header>
        <span class="meta">${esc(repo.owner)}</span>
        <h3><a href="${esc(repo.url)}" target="_blank" rel="noopener">${esc(repo.name)}</a></h3>
        ${metric(repo.stars, "stars")}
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
          ${paper.cited > 0 ? metric(paper.cited, "citations") : ""}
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
    `<a class="x-profile" href="${esc(profile.x)}" target="_blank" rel="noopener" aria-label="Muyu He on X" title="Muyu He on X"><svg aria-hidden="true" viewBox="0 0 1200 1227"><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.163 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6904H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" /></svg></a>`,
    `<a href="${esc(profile.github)}" target="_blank" rel="noopener">GitHub ${metric(profile.githubStars, "stars")}</a>`,
    `<a href="${esc(profile.scholar)}" target="_blank" rel="noopener">Scholar ${metric(profile.citations, "citations")}</a>`,
  ].join("");
}

document.getElementById("profile-links").innerHTML = profileLinks(PROFILE);
document.getElementById("repos").innerHTML = REPOS.map(repoEntry).join("");
document.getElementById("papers").innerHTML = PAPERS.map(paperEntry).join("");
