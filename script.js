/* =====================================================================
   FUNZIONAMENTO DEL SITO: non serve toccare nulla.
   I testi e i dati si cambiano in dati-ditta.js
   ===================================================================== */
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Inserisce nome e contatti in tutti i punti della pagina */
  document.querySelectorAll("[data-ditta]").forEach(el => {
    const v = DITTA[el.dataset.ditta];
    if (v) el.textContent = v;
  });
  const link = {
    tel: "tel:" + DITTA.telefono.replace(/[^\d+]/g, ""),
    mail: "mailto:" + DITTA.email,
    whatsapp: "https://wa.me/" + DITTA.whatsapp
  };
  document.querySelectorAll("[data-ditta-link]").forEach(a => { a.href = link[a.dataset.dittaLink]; });
  document.title = DITTA.nome + " – Ristrutturazioni, imbiancature e decorazioni";
  document.getElementById("anno").textContent = new Date().getFullYear();

  /* Icone disegnate (semplici, nello stesso stile) */
  const ICONE = {
    rullo: '<rect x="6" y="6" width="26" height="12" rx="3"/><path d="M32 12h4v10H20v6"/><rect x="17" y="28" width="6" height="10" rx="2"/>',
    spatola: '<path d="M8 28 28 8l6 6-20 20z"/><path d="M14 34h20"/>',
    casa: '<path d="M6 20 20 8l14 12"/><path d="M10 17v17h20V17"/><rect x="17" y="24" width="6" height="10"/>',
    pannello: '<rect x="7" y="7" width="26" height="26" rx="2"/><path d="M7 16h26M7 25h26M20 7v9M14 16v9M26 16v9M20 25v8"/>',
    goccia: '<path d="M20 6c6 9 10 14 10 19a10 10 0 0 1-20 0c0-5 4-10 10-19z"/><path d="M15 26a5 5 0 0 0 5 5"/>',
    rotolo: '<rect x="6" y="8" width="8" height="24" rx="4"/><path d="M10 8h22v24H10"/><path d="M20 15h6M18 22h10"/>'
  };

  document.getElementById("lista-servizi").innerHTML = SERVIZI.map(s => `
    <article class="service">
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICONE[s.icona] || ""}</svg>
      <h3>${esc(s.titolo)}</h3>
      <p>${esc(s.testo)}</p>
    </article>`).join("");

  document.getElementById("lista-finiture").innerHTML = FINITURE.map(f => `
    <article class="swatch">
      <div class="tex ${esc(f.classe)}" role="img" aria-label="Esempio di ${esc(f.nome)}"></div>
      <div class="txt"><h3>${esc(f.nome)}</h3><p>${esc(f.testo)}</p></div>
    </article>`).join("");

  const gal = document.getElementById("galleria");
  gal.innerHTML = LAVORI.length
    ? LAVORI.map(l => `<figure><img src="${esc(l.foto)}" alt="${esc(l.testo)}" loading="lazy"><figcaption>${esc(l.testo)}</figcaption></figure>`).join("")
    : [1, 2, 3].map(() => `<figure><div class="empty">Spazio per la foto di un lavoro</div><figcaption>Le foto dei vostri lavori andranno qui</figcaption></figure>`).join("");

  /* Modulo contatti: prepara un'email già compilata.
     Un sito statico non può inviare email da solo (vedi LEGGIMI.md). */
  const form = document.getElementById("modulo");
  const msg = document.getElementById("form-msg");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    msg.className = "form-msg";
    if (!d.nome || !d.telefono) { msg.textContent = "Inserite almeno nome e telefono."; msg.classList.add("err"); return; }
    if (!form.elements.privacy.checked) { msg.textContent = "Serve il consenso privacy per poter essere ricontattati."; msg.classList.add("err"); return; }
    const corpo = `Nome: ${d.nome}\nTelefono: ${d.telefono}\nEmail: ${d.email || "-"}\nTipo di lavoro: ${d.tipo}\n\n${d.messaggio || ""}`;
    const url = `mailto:${DITTA.email}?subject=${encodeURIComponent("Richiesta preventivo – " + d.tipo)}&body=${encodeURIComponent(corpo)}`;
    msg.textContent = `Si aprirà il vostro programma di posta con il messaggio pronto: premete Invia. Se non si apre, scriveteci a ${DITTA.email}.`;
    window.location.href = url;
  });
}
