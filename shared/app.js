// Kode bersama untuk Home dan halaman detail. Ubah isi portofolio di data/content.js.
const { profile, projects } = portfolioContent;

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("main-content").focus();
});

// Elemen yang dipakai di kedua halaman.
function fillLinks(list, links = []) {
  const items = links.map(({ url, label }) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    item.append(link);
    return item;
  });
  list.replaceChildren(...items);
  list.hidden = items.length === 0;
}

function fillParagraphs(container, paragraphs = []) {
  const elements = paragraphs.map((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  });
  container.append(...elements);
}

function fillTechStack(list, technologies) {
  const items = technologies.map((technology) => {
    const item = document.createElement("li");
    item.textContent = technology;
    return item;
  });
  list.replaceChildren(...items);
}

function createMedia(media, lazy = false) {
  const frame = document.createElement("div");
  frame.className = "media-frame";

  const fallback = document.createElement("span");
  fallback.className = "media-fallback";
  fallback.textContent = "Image unavailable";
  frame.append(fallback);
  if (!media?.src) return frame;

  const image = document.createElement("img");
  image.alt = media.alt || "";
  image.decoding = "async";
  image.draggable = false;
  if (lazy) image.loading = "lazy";

  fallback.hidden = true;
  image.addEventListener("error", () => {
    image.remove();
    fallback.hidden = false;
  }, { once: true });

  frame.append(image);
  image.src = media.src;
  return frame;
}

// Sampul untuk kartu Home dan pembuka halaman detail.
function buildPreview(project) {
  const preview = document.createElement("div");
  preview.className = "project-preview";
  preview.setAttribute("aria-hidden", "true");

  const images = project.covers?.length ? project.covers.slice(0, 3) : [null];
  preview.dataset.project = project.id;
  preview.dataset.images = images.length;
  preview.append(...images.map((media) => createMedia(media, true)));
  return preview;
}

// Animasi masuk yang dipakai ulang di kedua halaman.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let entrance;

function clearEntrance() {
  entrance?.revert();
  entrance = undefined;
}

function playEntrance(element) {
  if (reduceMotion.matches || !window.anime?.animate) return;
  entrance = window.anime.animate(element, {
    opacity: { from: 0.8, to: 1 },
    y: { from: "8px", to: "0px" },
    duration: 320,
    ease: "outCubic",
    onComplete: clearEntrance,
  });
}

reduceMotion.addEventListener("change", (event) => {
  if (event.matches) clearEntrance();
});
