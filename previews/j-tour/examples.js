// Pratinjau interaktif di samping penjelasan teknis J-Tour.
// Semua data contoh ada di data/content.js. Hanya ubin peta yang dimuat dari luar.
function createTourExample(type) {
  const panel = document.createElement("div");
  panel.className = "tour-example";
  panel.lang = "id";
  const { places, route } = projects.find((item) => item.id === "j-tour").demo;
  const place = places[0];

  if (type === "camera") {
    panel.innerHTML = `
      <strong>Foto ulasan</strong>
      <div class="tour-viewfinder"></div>
      <button type="button">Ambil foto contoh</button>`;
    panel.querySelector(".tour-viewfinder").append(tourPhoto(place));
    const button = panel.querySelector("button");
    button.addEventListener("click", () => {
      const taken = panel.classList.toggle("photo-taken");
      panel.querySelector("strong").textContent = taken ? "Foto ditambahkan" : "Foto ulasan";
      button.textContent = taken ? "Ambil ulang" : "Ambil foto contoh";
    });
  } else if (type === "map") {
    showTourMap(panel, route);
  } else if (type === "weather") {
    panel.innerHTML = `
      <strong>Cuaca di Jember</strong>
      <div class="tour-weather" role="status"></div>
      <label>Contoh kondisi
        <select>
          <option value="clear">Cerah</option>
          <option value="cloudy">Berawan</option>
          <option value="rain">Hujan</option>
        </select>
      </label>`;
    const samples = {
      clear: ["☀️", 31, "Cerah"],
      cloudy: ["☁️", 28, "Berawan"],
      rain: ["🌧️", 25, "Hujan"],
    };
    const select = panel.querySelector("select");
    function updateWeather() {
      const [icon, temp, condition] = samples[select.value];
      panel.querySelector(".tour-weather").textContent = icon + " " + temp + "°C  " + condition;
    }
    select.addEventListener("change", updateWeather);
    updateWeather();
  } else if (type === "state") {
    panel.innerHTML = `
      <strong>Wisata Populer</strong>
      <div class="tour-load" role="status"></div>
      <label>Status daftar
        <select>
          <option value="loading">Memuat</option>
          <option value="loaded">Berhasil</option>
          <option value="empty">Kosong</option>
          <option value="error">Gagal</option>
        </select>
      </label>`;
    const select = panel.querySelector("select");
    const output = panel.querySelector(".tour-load");
    function updateList() {
      if (select.value === "loaded") {
        output.replaceChildren(tourPhoto(place), place.name);
      } else if (select.value === "error") {
        const retry = document.createElement("button");
        retry.type = "button";
        retry.textContent = "Coba Lagi";
        retry.onclick = () => {
          select.value = "loaded";
          updateList();
          select.focus();
        };
        output.replaceChildren("Gagal memuat wisata populer", retry);
      } else {
        output.textContent = select.value === "loading" ? "Memuat destinasi…" : "Belum ada wisata populer";
      }
    }
    select.addEventListener("change", updateList);
    updateList();
  } else if (type.startsWith("review-")) {
    showReviewExample(panel, type, place);
  } else if (type === "api") {
    panel.innerHTML = `
      <strong>Ulasan contoh</strong>
      <div class="tour-sample-review">
        <span>★★★★★</span>
        <p>Pemandangan pantainya indah.</p>
      </div>
      <button type="button">Kirim ulasan contoh</button>
      <output></output>`;
    const button = panel.querySelector("button");
    const result = panel.querySelector("output");
    button.addEventListener("click", () => {
      const sent = button.textContent === "Kirim ulasan contoh";
      result.textContent = sent ? "201 Created · Ulasan tersimpan" : "";
      button.textContent = sent ? "Coba lagi" : "Kirim ulasan contoh";
    });
  }
  return panel;
}

// Rute contoh OSRM, diproyeksikan ke empat ubin OpenStreetMap pada zoom 12.
function showTourMap(panel, route) {
  panel.innerHTML = `
    <strong>Ambulu → Pantai Papuma</strong>
    <div class="tour-map">
      <div class="tour-tiles"></div>
      <canvas width="512" height="512" aria-label="Rute contoh menuju Pantai Papuma"></canvas>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
    </div>
    <button type="button" aria-pressed="false">Tampilkan rute</button>
    <output></output>`;
  const tiles = panel.querySelector(".tour-tiles");
  for (const y of [2143, 2144]) {
    for (const x of [3339, 3340]) {
      const tile = document.createElement("img");
      tile.loading = "lazy";
      tile.alt = "";
      tile.src = "https://tile.openstreetmap.org/12/" + x + "/" + y + ".png";
      tiles.append(tile);
    }
  }
  const ctx = panel.querySelector("canvas").getContext("2d");
  const button = panel.querySelector("button");
  const output = panel.querySelector("output");
  function draw(showRoute) {
    ctx.clearRect(0, 0, 512, 512);
    if (showRoute) {
      ctx.beginPath();
      for (const [x, y] of route.points) ctx.lineTo(x, y);
      ctx.lineWidth = 10;
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#1769da";
      ctx.stroke();
    }
    for (const [point, color] of [[route.points[0], "#1769da"], [route.points.at(-1), "#df3f36"]]) {
      ctx.beginPath();
      ctx.arc(...point, 12, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    button.setAttribute("aria-pressed", String(showRoute));
    button.textContent = showRoute ? "Sembunyikan rute" : "Tampilkan rute";
    output.textContent = showRoute ? route.distance + " · " + route.duration : "";
  }
  draw(false);
  button.addEventListener("click", () => draw(button.getAttribute("aria-pressed") !== "true"));
}

// Simulasi lokal untuk tiap tahap pengiriman ulasan.
function showReviewExample(panel, type, place) {
  panel.classList.add("review-example");
  const card = document.createElement("div");
  card.className = "tour-sample-review";
  const title = document.createElement("strong");
  const action = document.createElement("button");
  action.type = "button";
  const result = document.createElement("output");
  panel.append(title, card, action, result);

  if (type === "review-form") {
    title.textContent = place.name;
    card.innerHTML = '<label>Rating <select><option value="">Pilih bintang</option></select></label><label>Komentar <textarea rows="2"></textarea></label>';
    const rating = card.querySelector("select");
    for (let i = 1; i <= 5; i++) rating.add(new Option(i + " bintang", i));
    const comment = card.querySelector("textarea");
    action.textContent = "Periksa ulasan";
    action.onclick = () => {
      result.textContent = rating.value && comment.value.trim()
        ? "Siap dikirim · " + rating.value + "/5"
        : "Isi rating dan komentar dulu.";
    };
    return;
  }

  card.innerHTML = "<span>★★★★★</span><p>Pemandangan pantainya indah.</p>";
  if (type === "review-status") {
    title.textContent = "Kirim ulasan";
    action.textContent = "Kirim";
    action.onclick = () => {
      action.disabled = true;
      action.textContent = "Mengirim…";
      result.textContent = "isSubmitting = true";
      setTimeout(() => {
        action.disabled = false;
        action.textContent = "Ulangi";
        result.textContent = "isSubmitting = false · Ulasan tampil paling atas";
      }, 1000);
    };
  } else if (type === "review-response") {
    title.textContent = "POST /api/reviews";
    card.append(tourPhoto(place));
    action.textContent = "Lihat respons contoh";
    action.onclick = () => {
      result.textContent = "201 Created · success = true · data = ulasan";
    };
  } else if (type === "review-storage") {
    title.textContent = "Cloudinary → Firestore";
    card.append(tourPhoto(place));
    action.textContent = "Lihat data contoh";
    action.onclick = () => {
      result.textContent = "images[0] · url + publicId\nrating · 5\ncomment · Pemandangan pantainya indah.";
    };
  }
}
