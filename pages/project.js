// project.html membaca satu proyek dari data/content.js berdasarkan ID di URL.
const viewer = document.getElementById("image-viewer");
const viewerImage = viewer.querySelector("img");
const scaleButton = document.getElementById("viewer-scale");

function openImage(image) {
  viewerImage.src = image.src;
  viewerImage.alt = image.alt;
  viewer.classList.remove("actual-size");
  scaleButton.textContent = "Actual size";
  viewer.showModal();
}

scaleButton.addEventListener("click", () => {
  const actualSize = viewer.classList.toggle("actual-size");
  scaleButton.textContent = actualSize ? "Fit to screen" : "Actual size";
  viewer.querySelector(".viewer-image").scrollTo(0, 0);
});

viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

// Gambar yang berhasil dimuat bisa diperbesar dengan klik atau keyboard.
function renderImage(media) {
  const figure = document.createElement("figure");
  figure.className = "case-image";
  const frame = createMedia(media, true);
  const image = frame.querySelector("img");
  if (image) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "Enlarge " + (media.caption || media.alt || "image"));
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", () => openImage(image));
    image.addEventListener("error", () => button.remove(), { once: true });
    button.append(image);
    frame.append(button);
  }
  figure.append(frame);

  if (media.caption) {
    const caption = document.createElement("figcaption");
    caption.textContent = media.caption;
    if (media.credit) {
      const link = document.createElement("a");
      link.href = media.credit.url;
      link.textContent = media.credit.label;
      caption.append(" · ", link);
    }
    figure.append(caption);
  }
  return figure;
}

function renderGallery(images) {
  const gallery = document.createElement("div");
  gallery.className = "case-gallery";
  gallery.dataset.count = Math.min(images.length, 3);
  gallery.append(...images.map(renderImage));
  return gallery;
}

function codeFigure({ file, source, commit }) {
  const figure = document.createElement("figure");
  figure.className = "case-code";
  const caption = document.createElement("figcaption");
  caption.textContent = file;
  if (commit) {
    const link = document.createElement("a");
    link.href = commit;
    link.textContent = "View commit";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    caption.append(" · ", link);
  }

  const block = document.createElement("pre");
  block.tabIndex = 0;
  block.setAttribute("aria-label", file);
  const code = document.createElement("code");
  code.textContent = source;
  block.append(code);
  figure.append(caption, block);
  return figure;
}

function renderCode(snippet) {
  const details = document.createElement("details");
  details.className = "code-details";
  const toggle = document.createElement("summary");
  toggle.textContent = "View code · " + snippet.file;
  details.append(toggle, codeFigure(snippet));
  return details;
}

// Tampilkan median dari dua versi dengan skala yang sama.
function renderComparison({ metric, before, after, file, previous, current }) {
  const figure = document.createElement("figure");
  figure.className = "case-comparison";
  const caption = document.createElement("figcaption");
  caption.textContent = metric + " · Median time";
  figure.append(caption);

  const scale = Math.max(before, after);
  for (const [label, time] of [["Before", before], ["After", after]]) {
    const row = document.createElement("div");
    row.className = "comparison-row";
    const name = document.createElement("span");
    name.textContent = label;
    const track = document.createElement("span");
    track.className = "comparison-track";
    track.setAttribute("aria-hidden", "true");
    const bar = document.createElement("span");
    bar.style.width = (scale ? time / scale * 100 : 0) + "%";
    track.append(bar);
    const value = document.createElement("strong");
    value.textContent = time.toFixed(2) + " ms";
    row.append(name, track, value);
    figure.append(row);
  }

  const details = document.createElement("details");
  details.className = "code-details comparison-code";
  const toggle = document.createElement("summary");
  toggle.textContent = "Compare code · " + file;
  details.append(toggle,
    codeFigure({ file: "Before", source: previous }),
    codeFigure({ file: "After", source: current })
  );
  figure.append(details);
  return figure;
}

// Satu contoh memasangkan screenshot dengan alasan desain dan kode aslinya.
function renderExample({ heading, paragraphs, image, code, next }) {
  const example = document.createElement("div");
  example.className = "case-example";
  const copy = document.createElement("div");
  // Dua tahap yang menghasilkan layar yang sama bisa berbagi satu screenshot.
  for (const part of [{ heading, paragraphs, code }, next]) {
    if (!part) continue;
    const title = document.createElement("h3");
    title.textContent = part.heading;
    copy.append(title);
    fillParagraphs(copy, part.paragraphs);
    if (part.code?.source) copy.append(renderCode(part.code));
  }

  example.append(copy);
  if (image) {
    example.classList.add("case-pair");
    example.append(renderImage(image));
  }
  return example;
}

function renderSection({ id, heading, summary, paragraphs, images, examples, examplesLabel, code, takeaway, links, comparison }) {
  const section = document.createElement("section");
  section.className = "case-section";
  if (id) section.id = id;

  // Ringkasan tetap terlihat. Pembaca bisa membuka riset dan bukti per bagian.
  const body = document.createElement("div");
  body.className = "case-body";
  if (summary) {
    const details = document.createElement("details");
    const toggle = document.createElement("summary");
    const title = document.createElement("h2");
    title.textContent = heading;
    toggle.append(title);
    fillParagraphs(toggle, [summary]);
    details.append(toggle, body);
    section.append(details);
  } else if (heading) {
    const title = document.createElement("h2");
    title.textContent = heading;
    section.append(title);
  }
  if (!summary) section.append(body);
  // Teks dan kode di kiri, galeri di kanan. Di HP urutannya tetap sama.
  const visual = images?.length ? renderGallery(images) : null;
  const copy = visual ? document.createElement("div") : body;
  fillParagraphs(copy, paragraphs);
  if (comparison) copy.append(renderComparison(comparison));
  if (code?.source) copy.append(renderCode(code));
  if (visual) {
    const pair = document.createElement("div");
    pair.className = "case-pair case-pair-gallery";
    pair.append(copy, visual);
    body.append(pair);
  }
  // Grup opsional untuk urutan implementasi yang bisa dibuka pembaca.
  if (examples?.length) {
    const items = examples.map(renderExample);
    if (examplesLabel) {
      const group = document.createElement("details");
      group.className = "code-details case-implementation";
      const toggle = document.createElement("summary");
      toggle.textContent = examplesLabel;
      group.append(toggle, ...items);
      body.append(group);
    } else {
      body.append(...items);
    }
  }

  if (takeaway) {
    const note = document.createElement("p");
    note.className = "case-takeaway";
    note.textContent = takeaway;
    body.append(note);
  }
  if (links?.length) {
    const references = document.createElement("ul");
    references.className = "text-links case-references";
    fillLinks(references, links);
    body.append(references);
  }
  return section;
}

// Video opsional untuk proyek yang memakai rekaman atau panduan bergambar.
function renderTutorial({ src, poster }) {
  const dialog = document.getElementById("tutorial-viewer");
  const video = dialog.querySelector("video");
  const error = document.getElementById("tutorial-error");
  video.poster = poster;
  video.src = src;
  video.addEventListener("error", () => {
    error.hidden = false;
  });

  const button = document.createElement("button");
  button.type = "button";
  button.className = "hero-link";
  button.textContent = "Watch tutorial";
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => {
    dialog.showModal();
    video.play().catch(() => {
      // Kontrol bawaan tetap tersedia jika browser meminta klik Play.
    });
  });
  dialog.addEventListener("close", () => video.pause());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  return button;
}

function renderProject(project) {
  const title = project?.name ?? "Project not found";
  const summary = project?.description ?? "This project may have moved or the link may be incorrect.";
  document.title = `${title} | ${profile.shortName || profile.name}`;
  document.querySelector('meta[name="description"]').content = summary;
  const heading = document.getElementById("project-heading");
  heading.textContent = title;
  if (project) heading.dataset.project = project.id;
  document.getElementById("project-summary").textContent = summary;
  if (!project) return;

  const skills = document.getElementById("project-skills");
  for (const part of project.skills ?? []) {
    if (typeof part === "string") {
      skills.append(part);
    } else {
      const emphasis = document.createElement("strong");
      emphasis.textContent = part.highlight;
      skills.append(emphasis);
    }
  }
  skills.hidden = !skills.textContent;

  document.getElementById("project-platform").textContent = project.platform;
  fillTechStack(document.getElementById("detail-tech"), project.techStack);
  document.querySelector(".case-platform").hidden = false;
  const role = document.getElementById("detail-role");
  role.textContent = project.role;
  role.hidden = !project.role;

  let previewButton = null;
  if (project.demo?.articles?.length) {
    previewButton = createAppPreview(project.demo);
  } else if (project.demo?.type === "lawtionary") {
    previewButton = createLawtionaryPreview();
  } else if (project.demo?.type === "j-tour") {
    previewButton = createJTourPreview(project.demo);
  }

  if (!project.demo?.articles?.length && project.covers?.length) {
    const cover = project.detailIcon ? createMedia(project.detailIcon) : buildPreview(project);
    if (previewButton) {
      const screen = project.demo.type === "lawtionary" ? "editor" : "feed";
      const open = previewButton(screen, "Open " + project.name + " preview");
      open.className = project.detailIcon ? "case-icon" : "law-cover";
      open.setAttribute("aria-label", open.textContent);
      open.replaceChildren(cover);
      document.querySelector(".case-header").append(open);
    } else {
      document.querySelector(".case-header").append(cover);
    }
  }

  const actions = document.querySelector(".case-actions");
  fillLinks(document.getElementById("detail-links"), project.links);
  if (previewButton) {
    const start = previewButton("feed", "Try preview");
    start.className = "hero-link";
    actions.prepend(start);
  }
  if (project.tutorial?.src) actions.prepend(renderTutorial(project.tutorial));
  actions.hidden = !previewButton && !project.tutorial?.src && !project.links?.length;

  if (project.screenshots?.length) {
    const gallery = renderGallery(project.screenshots);
    gallery.classList.add("case-screenshots");
    document.getElementById("project-details").prepend(gallery);
  }

  const sections = project.sections.map(renderSection);
  document.getElementById("case-content").append(...sections);

  document.getElementById("project-details").hidden = false;

  function openSection(hash) {
    const section = sections.find((item) => item.id && "#" + item.id === hash);
    const details = section?.querySelector("details");
    if (details) details.open = true;
  }
  window.addEventListener("hashchange", () => openSection(location.hash));
  openSection(location.hash);
}

const projectId = new URLSearchParams(location.search).get("id");
const project = projects.find((entry) => entry.id === projectId);
renderProject(project);
playEntrance(document.querySelector(".case-header"));
