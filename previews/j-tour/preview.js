// Simulasi lokal. Edit daftar destinasi di blok J-Tour dalam data/content.js.
function createJTourPreview({ places }) {
  const dialog = document.getElementById("j-tour-preview");
  const scroll = dialog.querySelector(".tour-scroll");
  const explore = dialog.querySelector(".tour-explore");
  const detail = dialog.querySelector(".tour-detail");
  const search = dialog.querySelector("input");
  const filters = dialog.querySelector(".tour-filters");
  const list = dialog.querySelector(".tour-list");
  const save = dialog.querySelector(".tour-save");
  const saved = new Set();
  let category = "Semua";
  let selected;
  let listPosition = 0;
  const reviews = new Map();
  const review = createTourReview(dialog, places, (entry) => {
    reviews.set(selected, entry);
    showResult();
    showDetail();
    detail.querySelector(".tour-result").focus();
  });

  function showResult() {
    const result = detail.querySelector(".tour-result");
    const entry = reviews.get(selected);
    result.hidden = !entry;
    detail.querySelector(".tour-write").hidden = !!entry;
    if (!entry) return;
    result.tabIndex = -1;
    const rating = document.createElement("strong");
    rating.textContent = "Ulasan Anda · " + entry.rating + "/5";
    const comment = document.createElement("p");
    comment.textContent = entry.comment;
    result.replaceChildren(rating, comment, ...entry.photos.map(tourPhoto));
  }

  function showDetail() {
    review.screen.hidden = true;
    detail.hidden = false;
    scroll.scrollTop = 0;
  }

  function writeReview() {
    detail.hidden = true;
    scroll.scrollTop = 0;
    review.open(selected);
  }

  detail.querySelector(".tour-write").addEventListener("click", writeReview);
  review.back.addEventListener("click", () => {
    showDetail();
    detail.querySelector(".tour-write").focus();
  });

  function renderList() {
    const query = search.value.trim().toLowerCase();
    const results = places.filter((place) => {
      const matches = [place.name, place.category, "Jember"].some(
        (text) => text.toLowerCase().includes(query),
      );
      if (category === "Tersimpan") return matches && saved.has(place);
      return matches && (category === "Semua" || category === place.category);
    });
    for (const button of filters.children) {
      button.setAttribute("aria-pressed", String(button.textContent === category));
    }
    dialog.querySelector(".tour-count").textContent = results.length
      ? results.length + " destinasi ditemukan"
      : category === "Tersimpan" && !saved.size
        ? "Belum ada destinasi tersimpan."
        : "Destinasi tidak ditemukan.";
    list.replaceChildren(...results.map((place) => {
      const card = document.createElement("button");
      card.type = "button";
      const photo = document.createElement("img");
      photo.src = place.photo;
      photo.alt = "";
      const copy = document.createElement("span");
      const name = document.createElement("strong");
      name.textContent = place.name;
      const info = document.createElement("small");
      info.textContent = place.category + " · Jember";
      copy.append(name, info);
      if (saved.has(place)) {
        const badge = document.createElement("small");
        badge.textContent = "Tersimpan";
        copy.append(badge);
      }
      card.append(photo, copy);
      card.addEventListener("click", () => showPlace(place));
      return card;
    }));
    return results;
  }

  function updateSaved() {
    const active = saved.has(selected);
    save.setAttribute("aria-pressed", String(active));
    save.textContent = active ? "Hapus dari Tersimpan" : "Simpan destinasi";
  }

  function showPlace(place) {
    selected = place;
    listPosition = scroll.scrollTop;
    explore.hidden = true;
    showDetail();
    showResult();
    const photo = detail.querySelector("img");
    photo.src = place.photo;
    photo.alt = place.name;
    const title = detail.querySelector("h2");
    title.textContent = place.name;
    detail.querySelector(".tour-category").textContent = place.category + " · Jember";
    detail.querySelector(".tour-description").textContent = place.description;
    updateSaved();
    title.focus({ preventScroll: true });
  }

  const categories = new Set(places.map((place) => place.category));
  for (const label of ["Semua", ...categories, "Tersimpan"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      category = label;
      renderList();
    });
    filters.append(button);
  }
  search.addEventListener("input", renderList);
  save.addEventListener("click", () => {
    if (saved.has(selected)) saved.delete(selected);
    else saved.add(selected);
    updateSaved();
  });
  detail.querySelector(".tour-back").addEventListener("click", () => {
    detail.hidden = true;
    explore.hidden = false;
    const index = renderList().indexOf(selected);
    scroll.scrollTop = listPosition;
    const target = list.children[index] || search;
    target.focus({ preventScroll: true });
  });

  return makePreviewButton(dialog, (screen) => {
    category = "Semua";
    search.value = "";
    detail.hidden = true;
    explore.hidden = false;
    renderList();
    dialog.showModal();
    scroll.scrollTop = 0;
    review.screen.hidden = true;
    if (screen === "review") {
      showPlace(places[0]);
      if (!reviews.has(selected)) writeReview();
      else detail.querySelector(".tour-result").focus();
    }
  });
}

function tourPhoto(place) {
  const photo = document.createElement("img");
  photo.src = place.photo;
  photo.alt = place.name;
  return photo;
}

// Kamera dan galeri memakai aset lokal. Ulasan hanya hidup selama halaman ini terbuka.
function createTourReview(dialog, places, onSubmit) {
  const screen = dialog.querySelector(".tour-review");
  const form = screen.querySelector("form");
  const stars = form.querySelector(".tour-stars");
  const sources = form.querySelector(".tour-sources");
  const picker = form.querySelector(".tour-picker");
  const add = form.querySelector(".tour-add");
  const attachments = form.querySelector(".tour-attachments");
  const feedback = form.querySelector(".tour-feedback");
  const comment = form.querySelector("textarea");
  const photos = [];
  let selected;

  for (let value = 1; value <= 5; value++) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "rating";
    input.value = value;
    input.setAttribute("aria-label", value + " bintang");
    const star = document.createElement("span");
    star.textContent = "★";
    star.setAttribute("aria-hidden", "true");
    label.append(input, star);
    stars.append(label);
  }

  function closePicker() {
    sources.hidden = true;
    picker.hidden = true;
    picker.replaceChildren();
    add.setAttribute("aria-expanded", "false");
  }

  function renderPhotos() {
    attachments.replaceChildren(...photos.map((place, index) => {
      const item = document.createElement("div");
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Hapus foto " + (index + 1));
      remove.addEventListener("click", () => {
        photos.splice(index, 1);
        renderPhotos();
        add.focus();
      });
      item.append(tourPhoto(place), remove);
      return item;
    }));
    add.disabled = photos.length >= 5;
  }

  function attach(place) {
    photos.push(place);
    closePicker();
    renderPhotos();
    feedback.textContent = "Foto ditambahkan.";
    (add.disabled ? form.querySelector(".tour-submit") : add).focus();
  }

  add.addEventListener("click", () => {
    if (add.getAttribute("aria-expanded") === "true") {
      closePicker();
      return;
    }
    sources.hidden = false;
    add.setAttribute("aria-expanded", "true");
    feedback.textContent = "";
  });

  function selectSource(camera) {
    const options = camera ? [selected] : places;
    picker.hidden = false;
    picker.classList.toggle("tour-camera", camera);
    picker.replaceChildren(...options.map((place) => {
      const button = document.createElement("button");
      button.type = "button";
      button.append(tourPhoto(place));
      if (camera) {
        button.setAttribute("aria-label", "Ambil foto contoh");
        button.append("Ambil foto contoh");
      }
      button.addEventListener("click", () => attach(place));
      return button;
    }));
    picker.firstElementChild.focus();
  }

  sources.querySelector('[data-source="camera"]').addEventListener("click", () => selectSource(true));
  sources.querySelector('[data-source="gallery"]').addEventListener("click", () => selectSource(false));
  form.addEventListener("input", () => { feedback.textContent = ""; });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const rating = form.elements.rating.value;
    if (!rating) {
      feedback.textContent = "Silakan berikan rating.";
      stars.querySelector("input").focus();
      return;
    }
    if (!comment.value.trim()) {
      feedback.textContent = "Silakan tulis ulasan Anda.";
      comment.focus();
      return;
    }
    onSubmit({ rating, comment: comment.value.trim(), photos: [...photos] });
  });

  return {
    back: screen.querySelector(".tour-back"),
    screen,
    open(place) {
      selected = place;
      screen.hidden = false;
      screen.querySelector(".tour-place").textContent = place.name;
      form.reset();
      photos.length = 0;
      feedback.textContent = "";
      closePicker();
      renderPhotos();
      screen.querySelector("h2").focus({ preventScroll: true });
    },
  };
}
