/* Builds the page from projects.js. No need to edit this file. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const link = (text, url) => `<a href="${esc(url)}">${esc(text)}</a>`;

const contacts = [
  SITE.resume && ["Resume", SITE.resume],
  SITE.email && ["Email", "mailto:" + SITE.email],
  SITE.linkedin && ["LinkedIn", SITE.linkedin],
  SITE.github && ["GitHub", SITE.github]
].filter(Boolean);
$("buttons").innerHTML = contacts.map(c => link(c[0], c[1])).join("");
$("contact-links").innerHTML = contacts.map(c => link(c[0] === "Email" ? SITE.email : c[0], c[1])).join("");

const picture = (i, title) => `<a class="pic" href="${esc(i.src)}"><img loading="lazy" src="${esc(i.src)}" alt="${esc(i.alt || title)}"${i.fit === "contain" ? ' style="object-fit:contain"' : ""}></a>`;
const project = p => {
  const photos = p.photos || [], links = p.links || [];
  return `<article class="project" id="${esc(p.id)}"><div>
    ${photos.length ? picture(photos[0], p.title) : ""}
    ${photos.length > 1 ? `<div class="thumbs pic-row">${photos.slice(1).map(i => picture(i, p.title)).join("")}</div>` : ""}
    <table class="specs"><tbody>${p.results.map(r => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div>
    <div><h3>${esc(p.title)}</h3>
    <p class="meta">${p.status === "Complete" ? "" : `<span class="status">${esc(p.status)}.</span> `}${esc(p.tools)}</p>
    <p class="sum">${esc(p.summary)}</p>
    <ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${links.length ? `<p class="links">${links.map(l => link(l.text, l.url)).join("")}</p>` : ""}
    ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}</div></article>`;
};
$("done").innerHTML = PROJECTS.filter(p => p.status === "Complete").map(project).join("");
$("current").innerHTML = PROJECTS.filter(p => p.status !== "Complete").map(project).join("");
const job = j => `<div class="job"><p class="dates">${esc(j.dates)}</p><div><h3>${esc(j.role)}</h3><p class="meta">${esc(j.place)}</p>${j.text ? `<p>${esc(j.text)}</p>` : ""}</div></div>`;
$("exp").innerHTML = EXPERIENCE.map(job).join("");
const badge = e => e.logo ? `<img src="${esc(e.logo)}" alt="${esc(e.place)} logo">` : `<span aria-hidden="true">${esc(e.initials)}</span>`;
$("edu").innerHTML = EDUCATION.map(e => `<div class="job school"><p class="badge">${badge(e)}</p><div><h3>${esc(e.role)}</h3><p class="meta">${esc(e.place)}</p><p class="dates">${esc(e.dates)}</p></div></div>`).join("");
$("skill-list").innerHTML = SKILLS.map(s => `<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join("");
if (location.hash) { const t = $(location.hash.slice(1)); if (t) t.scrollIntoView(); }
