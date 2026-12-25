document.addEventListener("DOMContentLoaded", () => {
  ispisNavigacije();
  ispisFooter();
  initSlider();
  initScrollEffects();
  initToggleButtons();

  if (document.getElementById("treneri2")) {
    trenerDodaj("svi");
  }
  if (document.getElementById("forma1")) {
    napraviFormu1();
  }
  if (document.getElementById("kontakt")) {
    napraviFormu2();
  }
});

// ===== NAVIGACIJA SA AKTIVNIM LINKOM =====
function ispisNavigacije() {
  const nav = document.getElementById("navbarNav");
  if (!nav) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const linkovi = [
    { href: "index.html", text: "POČETNA" },
    { href: "cenovnik.html", text: "CENOVNIK" },
    { href: "contact.html", text: "KONTAKT" },
    { href: "o_autoru.html", text: "O AUTORU" }
  ];

  let html = `<ul class="navbar-nav ms-auto gap-1">`;
  linkovi.forEach(item => {
    const active = currentPage === item.href ? "active" : "";
    html += `<li class="nav-item">
               <a class="nav-link ${active}" href="${item.href}">${item.text}</a>
             </li>`;
  });
  html += `</ul>`;
  nav.innerHTML = html;
}

// ===== FOOTER =====
function ispisFooter() {
  const mreze2 = document.getElementById("mreze2");
  const mreze3 = document.getElementById("mreze3");
  const kontakt2 = document.getElementById("kontakt2");
  const vreme3 = document.getElementById("vreme3");

  if (mreze2) {
    mreze2.innerHTML = `
      <ul class="col-12 d-flex justify-content-center gap-4 mb-3">
        <li><a href="https://www.instagram.com/" target="_blank"><i class="fa-brands fa-instagram"></i></a></li>
        <li><a href="https://www.facebook.com/" target="_blank"><i class="fa-brands fa-facebook"></i></a></li>
        <li><a href="https://www.youtube.com/" target="_blank"><i class="fa-brands fa-youtube"></i></a></li>
      </ul>`;
  }
  if (mreze3) {
    mreze3.innerHTML = `
      <ul class="col-12 d-flex justify-content-center gap-4">
        <li><a href="sitemap.xml" target="_blank" title="Sitemap"><i class="fa-solid fa-sitemap"></i></a></li>
        <li><a href="rss.xml" target="_blank" title="RSS"><i class="fa-solid fa-rss"></i></a></li>
        <li><a href="document.pdf" target="_blank" title="Dokumentacija"><i class="fa-solid fa-file-pdf"></i></a></li>
      </ul>`;
  }
  if (kontakt2) {
    kontakt2.innerHTML = `
      <h6>Kontakt informacije</h6>
      <ul>
        <li><i class="fa-solid fa-location-dot"></i> Zdravka Čelara 16, Beograd</li>
        <li><i class="fa-solid fa-envelope"></i> nemanja.nedeljkovic.30.22@ict.edu.rs</li>
      </ul>`;
  }
  if (vreme3) {
    vreme3.innerHTML = `
      <h6>Radno vreme</h6>
      <ul>
        <li><i class="fa-regular fa-clock"></i> Pon–Sub: 07:00–23:00</li>
        <li><i class="fa-regular fa-clock"></i> Ned: 08:00–19:00</li>
      </ul>`;
  }
}

// ===== POPRAVLJEN SLAJDER (RELATIVNE PUTANJE) =====
function initSlider() {
  const img = document.getElementById("slika1");
  if (!img) return;

  const slike = [
    "assets/img/slika6.jpg",
    "assets/img/slika7.jpg",
    "assets/img/slika8.jpg"
  ];
  let index = 0;

  setInterval(() => {
    img.style.opacity = "0";
    setTimeout(() => {
      index = (index + 1) % slike.length;
      img.src = slike[index];
      img.style.opacity = "1";
    }, 400);
  }, 4500);
}

// ===== SCROLL EFEKTI & BACK TO TOP =====
function initScrollEffects() {
  const btn = document.getElementById("myBtn");
  const navWrap = document.querySelector("header .navbar-wrapper");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (btn) btn.style.display = y > 200 ? "block" : "none";
    if (navWrap) navWrap.classList.toggle("scrolled", y > 40);
  });
}

function topFunction() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== TOAST NOTIFIKACIJA =====
function showToast(poruka, isError = false) {
  let toast = document.querySelector(".custom-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "custom-toast";
    document.body.appendChild(toast);
  }
  toast.style.background = isError ? "#e63946" : "#10b981";
  toast.textContent = poruka;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

// ===== PRIKAŽI VIŠE / MANJE =====
function initToggleButtons() {
  const parovi = [
    ["togglebutton", "disclaimer"],
    ["togglebutton2", "disclaimer2"],
    ["togglebutton3", "disclaimer3"],
    ["togglebutton4", "disclaimer4"]
  ];

  parovi.forEach(([btnId, textId]) => {
    const btn = document.getElementById(btnId);
    const txt = document.getElementById(textId);
    if (!btn || !txt) return;

    txt.style.display = "none";
    btn.addEventListener("click", () => {
      const hidden = txt.style.display === "none";
      txt.style.display = hidden ? "block" : "none";
      btn.textContent = hidden ? "Prikaži manje" : "Prikaži više";
    });
  });
}

// ===== TRENERI SA FILTEROM (cenovnik.html) =====
const treneriPodaci = [
  { ime: "Stevan Maletić", opis: "Personalni trener boksa", tip: "box", slika: "trainer1.jpg", c1: "1.000 din", c30: "13.000 din" },
  { ime: "Joe Rogan", opis: "Personalni trener kickboksa", tip: "kickbox", slika: "trainer2.jpg", c1: "1.500 din", c30: "15.000 din" },
  { ime: "Ivan Milijevski", opis: "VIP trener boksa", tip: "box", slika: "trainer3.jpg", c1: "2.000 din", c30: "18.000 din" },
  { ime: "Jesson Li", opis: "Personalni trener MMA", tip: "mma", slika: "trainer4.jpg", c1: "1.500 din", c30: "21.000 din" }
];

function trenerDodaj(filter = "svi") {
  const container = document.getElementById("treneri2");
  if (!container) return;

  const filtrirani = filter === "svi"
    ? treneriPodaci
    : treneriPodaci.filter(t => t.tip === filter);

  let html = `<div class="row g-4 mt-2">`;
  filtrirani.forEach(t => {
    html += `
      <div class="col-12 col-md-6">
        <div class="modern-card">
          <div class="row g-0 h-100">
            <div class="col-5">
              <img src="assets/img/${t.slika}" class="h-100 w-100" style="object-fit:cover" alt="${t.ime}">
            </div>
            <div class="col-7 d-flex flex-column justify-content-center p-3">
              <h5 class="card-title">${t.ime}</h5>
              <p class="text-muted small mb-2">${t.opis}</p>
              <p class="mb-1">1 trening: <strong class="text-white">${t.c1}</strong></p>
              <p class="mb-3">30 treninga: <strong class="text-white">${t.c30}</strong></p>
              <a href="contact.html?sport=${t.tip}" class="btn-outline-accent btn-sm text-center">Zakaži</a>
            </div>
          </div>
        </div>
      </div>`;
  });
  html += `</div>`;
  container.innerHTML = html;
}

// ===== FORMA 1 (index.html) =====
function napraviFormu1() {
  const vestine = ["MMA", "BOX", "KICKBOX"];
  document.getElementById("ime").innerHTML = `<input type="text" id="ime1" class="form-control" placeholder="Ime (npr. Nemanja)"><span class="error-msg" id="err-ime">Ime mora početi velikim slovom.</span>`;
  document.getElementById("prezime").innerHTML = `<input type="text" id="prezime1" class="form-control" placeholder="Prezime (npr. Nedeljković)"><span class="error-msg" id="err-prezime">Prezime mora početi velikim slovom.</span>`;
  document.getElementById("email1").innerHTML = `<input type="email" id="emailInput" class="form-control" placeholder="Email adresa"><span class="error-msg" id="err-email">Unesite validan email.</span>`;
  document.getElementById("telefon").innerHTML = `<input type="tel" id="telefon1" class="form-control" placeholder="Telefon (npr. 0612345678)"><span class="error-msg" id="err-tel">Telefon mora početi sa 06 i imati 9-10 cifara.</span>`;
  document.getElementById("dropdownlista").innerHTML = `
    <select id="lista" class="form-select">
      <option value="">Izaberite veštinu</option>
      ${vestine.map(v => `<option value="${v}">${v}</option>`).join("")}
    </select><span class="error-msg" id="err-lista">Izaberite jednu veštinu.</span>`;
  document.getElementById("komentar").innerHTML = `<textarea id="tekstualno" class="form-control" rows="4" placeholder="Komentar ili cilj treninga..."></textarea>`;
  document.getElementById("dugme1").innerHTML = `<button type="button" class="btn-accent mt-3 w-100" onclick="proveraForme()">Pošalji prijavu</button>`;
}

function proveraForme() {
  const ime = document.getElementById("ime1").value.trim();
  const prezime = document.getElementById("prezime1").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const tel = document.getElementById("telefon1").value.trim();
  const sport = document.getElementById("lista").value;

  const okIme = /^[A-ZŠĐČĆŽ][a-zšđčćž]{1,20}$/.test(ime);
  const okPrez = /^[A-ZŠĐČĆŽ][a-zšđčćž]{1,25}$/.test(prezime);
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const okTel = /^06[0-9]{7,8}$/.test(tel);
  const okSport = sport !== "";

  document.getElementById("err-ime").classList.toggle("show", !okIme);
  document.getElementById("err-prezime").classList.toggle("show", !okPrez);
  document.getElementById("err-email").classList.toggle("show", !okEmail);
  document.getElementById("err-tel").classList.toggle("show", !okTel);
  document.getElementById("err-lista").classList.toggle("show", !okSport);

  if (okIme && okPrez && okEmail && okTel && okSport) {
    showToast("Uspešno ste se prijavili! Vidimo se na treningu.");
    document.getElementById("forma1").reset();
  } else {
    showToast("Proverite označena polja.", true);
  }
}

// ===== FORMA 2 (contact.html) =====
function napraviFormu2() {
  const params = new URLSearchParams(window.location.search);
  const preselect = (params.get("sport") || "").toUpperCase();
  const vestine = ["MMA", "BOX", "KICKBOX"];

  document.getElementById("ime2").innerHTML = `<input type="text" id="ime3" class="form-control" placeholder="Ime"><span class="error-msg" id="err2-ime">Obavezno veliko slovo.</span>`;
  document.getElementById("prezime2").innerHTML = `<input type="text" id="prezime3" class="form-control" placeholder="Prezime"><span class="error-msg" id="err2-prez">Obavezno veliko slovo.</span>`;
  document.getElementById("email2").innerHTML = `<input type="email" id="email3" class="form-control mb-3" placeholder="Email adresa"><span class="error-msg" id="err2-email">Neispravan email.</span>`;
  document.getElementById("dropdownlista2").innerHTML = `
    <select id="lista2" class="form-select mb-3">
      <option value="">Izaberite veštinu</option>
      ${vestine.map(v => `<option value="${v}" ${v === preselect ? "selected" : ""}>${v}</option>`).join("")}
    </select><span class="error-msg" id="err2-lista">Izaberite veštinu.</span>`;
  document.getElementById("dugme2").innerHTML = `<button type="button" class="btn-accent w-100" onclick="proveraForme2()">Pošalji poruku</button>`;
}

function proveraForme2() {
  const ime = document.getElementById("ime3").value.trim();
  const prez = document.getElementById("prezime3").value.trim();
  const email = document.getElementById("email3").value.trim();
  const sport = document.getElementById("lista2").value;

  const okIme = /^[A-ZŠĐČĆŽ][a-zšđčćž]{1,20}$/.test(ime);
  const okPrez = /^[A-ZŠĐČĆŽ][a-zšđčćž]{1,25}$/.test(prez);
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const okSport = sport !== "";

  document.getElementById("err2-ime").classList.toggle("show", !okIme);
  document.getElementById("err2-prez").classList.toggle("show", !okPrez);
  document.getElementById("err2-email").classList.toggle("show", !okEmail);
  document.getElementById("err2-lista").classList.toggle("show", !okSport);

  if (okIme && okPrez && okEmail && okSport) {
    showToast("Poruka uspešno poslata!");
    document.getElementById("kontakt").reset();
  } else {
    showToast("Molimo popunite sva polja ispravno.", true);
  }
}
