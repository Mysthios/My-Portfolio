// Preview statis. Aturan ejaan ini berjalan di browser tanpa model AI.
const lawRules = [
  ["di tanda tangani", "ditandatangani", "Awalan dan akhiran ditulis serangkai dengan gabungan kata “tanda tangan”."],
  ["ditanda tangani", "ditandatangani", "Gabungan kata yang mendapat awalan dan akhiran ditulis serangkai."],
  ["kerjasama", "kerja sama", "Gabungan kata “kerja sama” ditulis terpisah."],
  ["wajib untuk", "wajib", "Kata “untuk” dapat dihilangkan agar kalimat lebih ringkas."],
  ...["catat", "lakukan", "dokumentasikan", "teruskan", "simpan", "cabut", "laporkan", "susulkan",
      "verifikasi", "proses", "buat", "kirim", "laksanakan", "tunjuk"].map((verb) =>
    ["di " + verb, "di" + verb, "Awalan di- pada kata kerja pasif ditulis serangkai dengan kata dasarnya."]),
];

function lawFindings(text) {
  const findings = [];
  for (const [original, replacement, reason] of lawRules) {
    const pattern = new RegExp("\\b" + original + "\\b", "g");
    for (const match of text.matchAll(pattern)) {
      findings.push({ original, replacement, reason, offset: match.index });
    }
  }
  return findings.sort((a, b) => a.offset - b.offset);
}

function createLawtionaryPreview() {
  const dialog = document.getElementById("law-preview");
  const find = (selector) => dialog.querySelector(selector);
  const byId = (id) => find("#law-" + id);
  const dashboard = byId("dashboard");
  const editor = byId("editor");
  const workspace = find(".law-workspace");
  const reader = find(".law-reader");
  const paper = find(".law-paper");
  const side = find(".law-side");
  const suggestions = byId("suggestions");
  const status = find(".law-status");
  const mobile = window.matchMedia("(max-width: 780px)");
  let documents;
  let current;
  let findings;
  let selected;
  let font;
  let zoom;

  function element(tag, text, style) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (style) node.className = style;
    return node;
  }

  function button(text, action, style) {
    const node = element("button", text, style);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  // Dashboard dan kamus berbagi navigasi, seperti DashboardView di AMT.
  function showDashboard(dictionary) {
    editor.hidden = true;
    dashboard.hidden = false;
    byId("library-view").hidden = dictionary;
    byId("dictionary-view").hidden = !dictionary;
    byId("library").setAttribute("aria-pressed", String(!dictionary));
    byId("dictionary").setAttribute("aria-pressed", String(dictionary));
    if (dictionary) {
      byId("definition").hidden = true;
      byId("lookup").hidden = false;
      byId("query").focus();
    } else {
      byId("search").focus();
    }
  }

  function filterDocuments() {
    const query = byId("search").value.trim().toLowerCase();
    const grid = byId("grid");
    grid.replaceChildren();
    documents.forEach((doc, index) => {
      if (!doc.title.toLowerCase().includes(query) &&
          !doc.paragraphs.some((part) => part.text.toLowerCase().includes(query))) return;
      const card = button(doc.title, () => openDocument(index));
      card.title = doc.title;
      card.prepend(element("span", "", "law-file-icon"));
      grid.append(card);
    });
    if (!grid.children.length) grid.append(element("p", "Dokumen tidak ditemukan."));
  }

  function showDefinition(entry) {
    const [term, definition, source] = entry;
    const view = byId("definition");
    byId("lookup").hidden = true;
    view.hidden = false;
    view.querySelector("h2").textContent = term;
    const paragraphs = view.querySelectorAll("p");
    paragraphs[0].textContent = definition;
    paragraphs[1].textContent = source + " · Pasal 1";
    const related = lawGlossary.filter((item) => item !== entry && item[2] === source);
    byId("related").replaceChildren(...related.map((item) => button(item[0], () => showDefinition(item))));
    byId("back").focus();
    view.parentElement.scrollTop = 0;
  }

  function filterTerms() {
    const query = byId("query").value.trim().toLowerCase();
    const matches = lawGlossary.filter(([term]) => term.toLowerCase().includes(query));
    byId("terms").replaceChildren(...matches.map((entry) => button(entry[0], () => showDefinition(entry))));
    if (!matches.length) byId("terms").append(element("p", "Istilah yang kamu cari tidak ada"));
  }

  function showPanel(panel) {
    workspace.dataset.panel = panel;
    byId("docs").setAttribute("aria-pressed", String(panel === "files" || panel === "both"));
    byId("side").setAttribute("aria-pressed", String(panel === "suggestions" || panel === "both"));
  }

  function updatePosition() {
    const index = findings.indexOf(selected);
    byId("position").textContent = (index < 0 ? "—" : index + 1) + " dari " + findings.length;
    byId("prev").disabled = index <= 0;
    byId("next").disabled = !findings.length || index === findings.length - 1;
    byId("review-part").disabled = !selected;
  }

  function selectFinding(item, fromPaper) {
    selected = item;
    updatePosition();
    for (const entry of findings) {
      entry.mark.classList.toggle("law-selected", entry === selected);
      entry.card.classList.toggle("law-selected", entry === selected);
    }
    if (mobile.matches) showPanel(fromPaper ? "suggestions" : "paper");
    else if (workspace.dataset.panel !== "both") showPanel("suggestions");
    if (!mobile.matches || !fromPaper) {
      reader.scrollTop += item.mark.getBoundingClientRect().top - reader.getBoundingClientRect().top - reader.clientHeight / 3;
    }
    if (!mobile.matches || fromPaper) side.scrollTop = item.card.offsetTop - 12;
  }

  function resolve(item, accept) {
    const part = item.part;
    if (accept) {
      const end = item.offset + item.original.length;
      part.text = part.text.slice(0, item.offset) + item.replacement + part.text.slice(end);
      for (const next of part.matches) {
        if (next.offset > item.offset) next.offset += item.replacement.length - item.original.length;
      }
    }
    part.matches = part.matches.filter((entry) => entry !== item);
    selected = null;
    renderParagraph(part);
    renderSuggestions();
    if (mobile.matches) {
      showPanel("paper");
      reader.scrollTop = part.node.offsetTop - 80;
    }
    status.textContent = accept ? "“" + item.original + "” diubah menjadi “" + item.replacement + "”." : "Saran diabaikan.";
  }

  function renderSuggestions() {
    findings = current.paragraphs.flatMap((part) => part.matches);
    suggestions.replaceChildren();
    byId("count").textContent = findings.length;
    for (const item of findings) {
      const card = document.createElement("section");
      const title = item.original === "wajib untuk" ? "Kejelasan Kalimat" : "Perbaikan Ejaan";
      const label = button(title, () => selectFinding(item, false), "law-jump");
      const change = element("p", "", "law-change");
      change.append(element("del", item.original), " ", element("strong", item.replacement));
      const actions = document.createElement("div");
      actions.append(button("Terima", () => resolve(item, true)), button("Abaikan", () => resolve(item, false)));
      card.append(label, change, element("p", item.reason), actions);
      card.addEventListener("click", (event) => {
        if (!event.target.closest("button")) selectFinding(item, false);
      });
      item.card = card;
      suggestions.append(card);
    }
    if (!findings.length) suggestions.append(element("p", "Tidak ada saran perbaikan"));
    updatePosition();
  }

  function renderParagraph(part) {
    const node = part.node;
    node.replaceChildren();
    let cursor = 0;
    for (const item of part.matches) {
      item.part = part;
      item.mark = element("mark", item.original);
      item.mark.tabIndex = 0;
      item.mark.setAttribute("role", "button");
      item.mark.setAttribute("contenteditable", "false");
      item.mark.addEventListener("click", () => selectFinding(item, true));
      item.mark.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectFinding(item, true);
        }
      });
      node.append(part.text.slice(cursor, item.offset), item.mark);
      cursor = item.offset + item.original.length;
    }
    node.append(part.text.slice(cursor));
  }

  function review(parts) {
    selected = null;
    for (const part of parts) {
      part.matches = lawFindings(part.text);
      part.changed = false;
      renderParagraph(part);
    }
    renderSuggestions();
    byId("analysis").open = false;
    showPanel(mobile.matches ? "suggestions" : "both");
    status.textContent = "Pemeriksaan ejaan lokal selesai. " + findings.length + " saran aktif.";
  }

  function setDisplay(points, percent) {
    font = Math.max(8, Math.min(36, points));
    zoom = Math.max(75, Math.min(200, percent));
    paper.style.fontSize = font * zoom / 100 + "px";
    byId("font").textContent = font + "pt";
    byId("size").textContent = zoom + "%";
    byId("smaller").disabled = font === 8;
    byId("larger").disabled = font === 36;
    byId("minus").disabled = zoom === 75;
    byId("plus").disabled = zoom === 200;
  }

  function openDocument(index) {
    current = documents[index];
    selected = null;
    editor.hidden = false;
    dashboard.hidden = true;
    byId("title").textContent = current.title;
    byId("title").title = current.title;
    byId("analysis").open = false;
    const files = byId("files");
    files.replaceChildren(...documents.map((doc, i) => {
      const file = button(doc.title, () => openDocument(i));
      file.setAttribute("aria-pressed", String(index === i));
      file.title = doc.title;
      return file;
    }));
    paper.replaceChildren();
    current.paragraphs.forEach((part, i) => {
      const heading = i === 0 || part.text.startsWith("PASAL ");
      part.node = element(heading ? "h3" : "p", "");
      part.node.contentEditable = "plaintext-only";
      part.node.addEventListener("input", () => {
        part.text = part.node.innerText;
        part.matches = [];
        part.changed = true;
        selected = null;
        renderSuggestions();
        status.textContent = "Teks berubah. Pilih Analisis untuk memeriksa ulang.";
      });
      part.node.addEventListener("blur", () => {
        if (!part.matches.length) renderParagraph(part);
      });
      renderParagraph(part);
      paper.append(part.node);
    });
    renderSuggestions();
    showPanel(mobile.matches ? "paper" : "both");
    setDisplay(18, 100);
    reader.scrollTop = 0;
    side.scrollTop = 0;
    status.textContent = "Klik sorotan untuk meninjau saran. Buka dashboard untuk mengakses Kamus.";
  }

  function reset() {
    documents = lawSamples.map(({ title, paragraphs }) => ({
      title,
      paragraphs: paragraphs.map((text) => ({ text, matches: lawFindings(text) })),
    }));
    byId("search").value = "";
    byId("query").value = "";
    filterDocuments();
    filterTerms();
    openDocument(0);
  }

  byId("reset").onclick = reset;
  byId("home").onclick = byId("library").onclick = () => showDashboard(false);
  byId("kamus").onclick = byId("dictionary").onclick = () => showDashboard(true);
  byId("back").onclick = () => showDashboard(true);
  byId("search").oninput = filterDocuments;
  byId("query").oninput = filterTerms;
  byId("query").onkeydown = (event) => {
    const first = byId("terms").querySelector("button");
    if (event.key === "Enter" && first) first.click();
  };
  function togglePanel(panel, other) {
    const active = workspace.dataset.panel;
    if (active === panel) showPanel("paper");
    else if (active === "both") showPanel(other);
    else if (mobile.matches || active === "paper") showPanel(panel);
    else showPanel("both");
  }
  byId("docs").onclick = () => togglePanel("files", "suggestions");
  byId("side").onclick = () => togglePanel("suggestions", "files");
  byId("prev").onclick = () => selectFinding(findings[findings.indexOf(selected) - 1], false);
  byId("next").onclick = () => selectFinding(findings[findings.indexOf(selected) + 1], false);
  byId("smaller").onclick = () => setDisplay(font - 1, zoom);
  byId("larger").onclick = () => setDisplay(font + 1, zoom);
  byId("minus").onclick = () => setDisplay(font, zoom - 10);
  byId("plus").onclick = () => setDisplay(font, zoom + 10);
  byId("size").onclick = () => setDisplay(font, 100);
  byId("review").onclick = () => review(current.paragraphs.filter((part) => part.changed || part.matches.length));
  byId("review-all").onclick = () => review(current.paragraphs);
  byId("review-part").onclick = () => review([selected.part]);
  byId("export").onclick = () => {
    const text = current.paragraphs.map((part) => part.text).join("\n\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    link.download = current.title + ".txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  dialog.addEventListener("click", (event) => {
    if (!event.target.closest("#law-analysis")) byId("analysis").open = false;
  });
  mobile.addEventListener("change", () => showPanel(mobile.matches ? "paper" : "both"));

  return makePreviewButton(dialog, (screen) => {
    reset();
    dialog.showModal();
    if (screen === "dictionary") showDashboard(true);
    else reader.focus({ preventScroll: true });
  });
}
