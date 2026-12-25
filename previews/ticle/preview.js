// Tombol dan penutup dialog dipakai oleh semua preview interaktif.
function makePreviewButton(dialog, open) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  return (screen, label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", () => open(screen));
    return button;
  };
}

// Simulasi web dari data Ticle di data/content.js. Semua artikel dibaca secara lokal.
function createAppPreview(demo) {
  const dialog = document.getElementById("app-preview");
  const feed = dialog.querySelector(".preview-feed");
  const story = dialog.querySelector(".preview-story");
  const title = document.getElementById("preview-title");
  const back = document.getElementById("preview-back");
  const size = document.getElementById("preview-size");
  let selectedCard;

  function showFeed() {
    story.hidden = true;
    feed.hidden = false;
    back.hidden = true;
    title.textContent = "Discover";
    selectedCard?.focus({ preventScroll: true });
  }

  function showStory(article, card) {
    selectedCard = card;
    feed.hidden = true;
    story.hidden = false;
    back.hidden = false;
    title.textContent = article.author;

    const headline = document.createElement("h3");
    headline.textContent = article.title;
    const deck = document.createElement("p");
    deck.className = "preview-deck";
    deck.textContent = article.deck;
    const photo = createMedia({ src: article.src, alt: article.alt });
    story.replaceChildren(headline, deck, photo);
    fillParagraphs(story, article.paragraphs);
    story.scrollTop = 0;
    story.focus({ preventScroll: true });
  }

  // Kartu memakai judul yang sama dengan halaman baca, dengan ruang untuk thumbnail.
  const cards = demo.articles.map((article) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "preview-card";
    const author = document.createElement("span");
    author.className = "preview-author";
    author.textContent = article.author;
    const headline = document.createElement("span");
    headline.className = "preview-headline";
    headline.textContent = article.title;
    const deck = document.createElement("span");
    deck.className = "preview-deck";
    deck.textContent = article.deck;
    const thumbnail = createMedia({ src: article.src, alt: "" });
    const readingTime = document.createElement("span");
    readingTime.className = "preview-time";
    readingTime.textContent = article.readTime + " min to read";
    card.append(author, headline, deck, thumbnail, readingTime);
    card.addEventListener("click", () => showStory(article, card));
    return card;
  });
  feed.append(...cards);

  back.addEventListener("click", showFeed);
  size.addEventListener("click", () => {
    const large = dialog.classList.toggle("larger-text");
    size.setAttribute("aria-pressed", String(large));
  });
  // Tombol dari studi kasus bisa langsung membuka artikel atau teks yang lebih besar.
  function open(screen) {
    selectedCard = null;
    showFeed();
    const large = screen === "large";
    size.setAttribute("aria-pressed", String(large));
    dialog.classList.toggle("larger-text", large);
    dialog.showModal();
    feed.scrollTop = 0;
    feed.focus({ preventScroll: true });
    const index = demo.articles.findIndex((article) => article.id === screen);
    if (index >= 0) showStory(demo.articles[index], cards[index]);
  }

  const previewButton = makePreviewButton(dialog, open);

  const header = document.querySelector(".case-header");
  header.classList.add("with-preview");
  const insight = document.createElement("p");
  insight.className = "preview-insight";
  insight.textContent = demo.insight;

  header.querySelector(".case-summary").after(insight);

  const cover = previewButton("feed", "Open Discover preview");
  cover.className = "preview-cover";
  cover.setAttribute("aria-label", cover.textContent);
  cover.replaceChildren(createMedia({ src: demo.cover, alt: "" }));
  header.append(cover);
  return previewButton;
}
