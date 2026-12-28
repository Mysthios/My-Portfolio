// Isi halaman utama dan kartu proyek berasal dari data/content.js.
const profileName = document.getElementById("profile-name");
const projectsHeading = document.getElementById("projects-heading");
const grid = document.getElementById("project-grid");
const cardTemplate = document.getElementById("project-card-template");
const legacyProjectPrefix = "#project/";

const homeAnchors = new Map([
  ["#home", profileName],
  ["#projects", projectsHeading],
  ["#about", document.getElementById("about-heading")],
  ["#experience", document.getElementById("experience-heading")],
  ["#education", document.getElementById("education-heading")],
  ["#contact", document.getElementById("contact-heading")],
]);

function renderProfile() {
  document.title = `${profile.name} | Portfolio`;
  if (profile.about?.length) {
    document.querySelector('meta[name="description"]').content = [profile.name, profile.role, profile.about[0]].join(" · ");
  }

  profileName.textContent = profile.greeting || profile.name;
  document.getElementById("profile-role").textContent = profile.role || "";
  document.getElementById("profile-photo").append(createMedia(profile.photo));
  fillParagraphs(document.getElementById("profile-about"), profile.about);
  fillLinks(document.getElementById("profile-links"), profile.links);
  renderHistory("experience", profile.experience);
  renderHistory("education", profile.education);
}

function renderHistory(id, entries = []) {
  const section = document.getElementById(id);
  section.hidden = entries.length === 0;
  const template = document.getElementById("history-entry-template");
  const items = entries.map(({ title, organization, period, description, link }) => {
    const entry = template.content.firstElementChild.cloneNode(true);
    entry.querySelector("h3").textContent = title;
    entry.querySelector(".history-period").textContent = period;
    entry.querySelector(".history-organization").textContent = organization;
    entry.querySelector(".history-description").textContent = description;

    if (link?.url) {
      const anchor = entry.querySelector(".history-link");
      anchor.href = link.url;
      anchor.textContent = link.label;
      anchor.hidden = false;
    }
    return entry;
  });
  document.getElementById(id + "-list").replaceChildren(...items);
}

function getProjectHref(id) {
  return `project.html?id=${encodeURIComponent(id)}`;
}

function renderProjects() {
  const cards = projects.map((project, index) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    card.href = getProjectHref(project.id);

    const title = card.querySelector("h3");
    title.id = `project-card-title-${index}`;
    title.textContent = project.name;
    card.setAttribute("aria-labelledby", title.id);

    const techStack = card.querySelector(".tech-stack");
    techStack.id = `project-card-tech-${index}`;
    fillTechStack(techStack, project.techStack);
    card.setAttribute("aria-describedby", techStack.id);

    card.querySelector(".eyebrow").textContent = project.platform;
    card.querySelector(".card-description").textContent = project.cardDescription || project.description;
    card.prepend(buildPreview(project));
    return card;
  });

  grid.replaceChildren(...cards);
  document.getElementById("empty-projects").hidden = cards.length > 0;
}

// Link lama #project/<id> diarahkan ke halaman detail yang sekarang.
function redirectLegacyProject() {
  if (!location.hash.startsWith(legacyProjectPrefix)) return false;

  let id = location.hash.slice(legacyProjectPrefix.length);
  try {
    id = decodeURIComponent(id);
  } catch {
    // ID yang rusak akan ditangani oleh halaman detail.
  }

  location.replace(getProjectHref(id));
  return true;
}

function scrollToHomeSection(moveFocus = false) {
  clearEntrance();
  const hash = location.hash;
  const heading = homeAnchors.get(hash);
  if (!heading) return;

  if (hash === "#home") {
    window.scrollTo(0, 0);
  } else {
    heading.closest("section").scrollIntoView();
  }
  if (!moveFocus) return;
  heading.focus({ preventScroll: true });
  if (hash === "#projects") playEntrance(grid);
}

// Simpan kartu asal supaya tombol Back mengembalikan posisi dan fokus.
grid.addEventListener("click", (event) => {
  const modifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (event.defaultPrevented || event.button !== 0 || modifiedClick) return;
  const card = event.target.closest("a[data-project-entry]");
  if (!card) return;

  const projectOrigin = { href: card.href, scroll: window.scrollY };
  history.replaceState({ ...history.state, projectOrigin }, "");
});

window.addEventListener("pageshow", (event) => {
  const navigation = performance.getEntriesByType("navigation")[0];
  const origin = history.state?.projectOrigin;
  if (!origin || (!event.persisted && navigation?.type !== "back_forward")) return;

  const card = Array.from(grid.querySelectorAll("a[data-project-entry]"))
    .find((link) => link.href === origin.href);
  if (!card) return;

  window.scrollTo(0, origin.scroll);
  card.focus({ preventScroll: true });
});

window.addEventListener("hashchange", () => {
  if (!redirectLegacyProject()) scrollToHomeSection(true);
});

if (!redirectLegacyProject()) {
  renderProfile();
  renderProjects();
  scrollToHomeSection();
  if (!location.hash || location.hash === "#home") playEntrance(document.getElementById("home"));
}
