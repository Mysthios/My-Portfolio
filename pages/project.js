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

function renderCode({ file, source }) {
  const figure = document.createElement("figure");
  figure.className = "case-code";
  const caption = document.createElement("figcaption");
  caption.textContent = file;

  const block = document.createElement("pre");
  block.tabIndex = 0;
  block.setAttribute("aria-label", file);
  const code = document.createElement("code");
  code.textContent = source;
  block.append(code);
  figure.append(caption, block);
  const details = document.createElement("details");
  details.className = "code-details";
  const toggle = document.createElement("summary");
  toggle.textContent = "View code · " + file;
  details.append(toggle, figure);
  return details;
}

function addPreview(container, screen, previewButton) {
  if (!screen || !previewButton) return;
  const labels = { dictionary: "Try glossary", large: "Try larger text", review: "Try writing a review" };
  const label = labels[screen] || "Try preview";
  const button = previewButton(screen, label);
  button.className = "example-preview";
  container.append(button);
}

// Satu contoh memasangkan screenshot dengan alasan desain dan kode aslinya.
function renderExample({ heading, paragraphs, image, code, preview, demo }, previewButton) {
  const example = document.createElement("div");
  example.className = "case-example";
  const copy = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = heading;
  copy.append(title);
  fillParagraphs(copy, paragraphs);
  addPreview(copy, preview, previewButton);
  if (code?.source) copy.append(renderCode(code));

  example.append(copy);
  if (demo || image) {
    example.classList.add("case-pair");
    example.append(demo ? createTourExample(demo) : renderImage(image));
  }
  return example;
}

function renderSection({ id, heading, summary, paragraphs, images, examples, examplesLabel, code, illustration, takeaway, links, preview }, previewButton) {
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
  const visual = illustration === "reading-position"
    ? createReadingPositionExample()
    : images?.length ? renderGallery(images) : null;
  const copy = visual ? document.createElement("div") : body;
  fillParagraphs(copy, paragraphs);
  addPreview(copy, preview, previewButton);
  if (code?.source) copy.append(renderCode(code));
  if (visual) {
    const pair = document.createElement("div");
    pair.className = images?.length ? "case-pair case-pair-gallery" : "case-pair";
    pair.append(copy, visual);
    body.append(pair);
  }
  // Grup opsional untuk urutan implementasi yang bisa dibuka pembaca.
  if (examples?.length) {
    const items = examples.map((example) => renderExample(example, previewButton));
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

  const sections = project.sections.map((section) => renderSection(section, previewButton));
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

// Ilustrasi posisi baca, memakai teks contoh dan tanpa mengubah dokumen asli.
function createReadingPositionExample() {
  const panel = document.createElement("div");
  panel.className = "reading-example";
  panel.innerHTML = `
    <strong>Editing a clause</strong>
    <div class="clause">
      <small>Page 4 of 9 · Article 6</small>
      <p>The parties agree to the terms below.</p>
    </div>
    <button type="button">Edit this clause</button>
    <output></output>`;
  const button = panel.querySelector("button");
  const text = panel.querySelector("p");
  const result = panel.querySelector("output");
  const original = text.textContent;
  button.onclick = () => {
    const edited = text.textContent === original;
    text.textContent = edited ? "Both parties agree to the terms below." : original;
    result.textContent = edited ? "The editor stays on page 4." : "";
    button.textContent = edited ? "Undo edit" : "Edit this clause";
  };
  return panel;
}
