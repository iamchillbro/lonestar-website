(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = "lonestar-location";
  const esc = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const money = n => "৳" + n.toLocaleString("en-US") + "+";
  const priceOf = it => it.priceText ? it.priceText.replace(/(\d+)\+/g, "৳$1+") : money(it.price);
  const visible = (x, loc) => !x.only || x.only === loc;

  // Location: ?loc=ctg in the URL wins, then the saved choice.
  const store = { get() { try { return localStorage.getItem(KEY); } catch { return null; } },
                  set(v) { try { localStorage.setItem(KEY, v); } catch {} } };
  const hashLoc = { "#dhaka": "dhaka", "#ctg": "ctg", "#chittagong": "ctg" }[location.hash];
  const urlLoc = new URLSearchParams(location.search).get("loc") || hashLoc;
  let current = LOCATIONS[urlLoc] ? urlLoc : (LOCATIONS[store.get()] ? store.get() : null);

  function renderMenu(loc) {
    const cats = MENU.filter(c => visible(c, loc));
    $("#tabs").innerHTML = cats.map(c => `<a href="#cat-${c.id}" data-id="${c.id}">${esc(c.title)}</a>`).join("");
    const guide = $("#doneness-tpl").innerHTML;
    $("#menu-body").innerHTML = cats.map(c => `
      <section class="cat${c.only ? " cat--special" : ""}" id="cat-${c.id}">
        <div class="cat__head">
          <h3 class="cat__title"${c.only ? ` data-badge="${c.only === "ctg" ? "CTG" : "Dhaka"} only"` : ""}>${esc(c.title)}</h3>
          ${c.note ? `<p class="cat__note">${esc(c.note)}${c.withSides ? ' <a href="#sides">See sides &amp; sauces</a>' : ""}</p>` : ""}
        </div>
        ${c.id === "steak" ? guide : ""}
        <div class="grid">
          ${c.items.filter(i => visible(i, loc) && i.img).map(i => `
            <article class="dish">
              ${i.img ? `<button class="dish__photo" data-img="${i.img}" data-name="${esc(i.name)}" data-desc="${esc(i.desc || "")}" data-price="${esc(priceOf(i))}" aria-label="View photo of ${esc(i.name)}">
                <img src="img/dishes/${i.img}-600.webp" srcset="img/dishes/${i.img}-600.webp 600w, img/dishes/${i.img}-1200.webp 1200w" sizes="(max-width:640px) 100vw, 400px" alt="${esc(i.name)}" loading="lazy"></button>` : ""}
              <div class="dish__body">
                <div class="dish__top"><h4 class="dish__name">${esc(i.name)}</h4>${i.priceText ? "" : `<span class="dish__price">${priceOf(i)}</span>`}</div>
                ${i.priceText ? `<span class="dish__price">${priceOf(i)}</span>` : ""}
                ${i.note ? `<span class="dish__note">${esc(i.note)}</span>` : ""}
                ${i.desc ? `<p class="dish__desc">${esc(i.desc)}</p>` : ""}
              </div>
            </article>`).join("")}
        </div>
        ${(() => {
          const rest = c.items.filter(i => visible(i, loc) && !i.img);
          return rest.length ? `<ul class="also">${rest.map(i => `
            <li><span class="also__name">${esc(i.name)}${i.note ? ` <small>${esc(i.note)}</small>` : ""}</span><span class="also__dots"></span><span class="dish__price">${priceOf(i)}</span></li>`).join("")}</ul>` : "";
        })()}
      </section>`).join("");
    spy();
  }

  function renderVisit(loc) {
    $("#visit-grid").innerHTML = Object.values(LOCATIONS).map(l => `
      <div class="venue${l.id === loc ? " current" : ""}">
        <span class="venue__city">${esc(l.city)}${l.id === loc ? " · You’re viewing this menu" : ""}</span>
        <h3 class="venue__name">${esc(l.name)}</h3>
        <p>${esc(l.address)}</p>
        <p>${esc(l.hours)}</p>
        <a class="venue__phone" href="tel:${l.phoneIntl}">${esc(l.phone)}</a>
        <div class="venue__btns">
          <a class="btn btn--sm" href="tel:${l.phoneIntl}">Call to Reserve</a>
          <a class="btn btn--sm btn--ghost" href="${l.maps}" target="_blank" rel="noopener">Directions</a>
          <a class="btn btn--sm btn--ghost" href="${l.facebook}" target="_blank" rel="noopener">Facebook</a>
        </div>
      </div>`).join("");
  }

  function apply(loc) {
    current = loc;
    store.set(loc);
    const L = LOCATIONS[loc];
    $$("[data-bind]").forEach(el => el.textContent = L[el.dataset.bind]);
    $$("[data-bind-href]").forEach(el => el.href = "tel:" + L.phoneIntl);
    document.title = `The Lone Star Steakhouse ${L.name}, ${L.city} — Menu`;
    try { if (location.protocol.startsWith("http") && !/claude|artifact/.test(location.host)) { const u = new URL(location.href); u.searchParams.set("loc", loc); history.replaceState(null, "", u); } } catch {}
    renderMenu(loc);
    renderVisit(loc);
  }

  function openGate() { $("#gate").hidden = false; document.body.classList.add("locked"); $(".loc-card").focus(); }
  function closeGate() { $("#gate").hidden = true; document.body.classList.remove("locked"); }

  $$(".loc-card").forEach(b => b.addEventListener("click", () => { apply(b.dataset.loc); closeGate(); window.scrollTo(0, 0); }));
  $("#loc-pill").addEventListener("click", openGate);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && current && !$("#gate").hidden) closeGate(); });

  // Highlight the category tab in view
  let io;
  function spy() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      $$("#tabs a").forEach(a => a.classList.toggle("active", a.dataset.id === e.target.id.slice(4)));
      const a = $(`#tabs a[data-id="${e.target.id.slice(4)}"]`), t = $("#tabs");
      a && t.scrollTo({ left: a.offsetLeft - t.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$(".cat").forEach(s => io.observe(s));
  }

  // Photo viewer
  const viewer = $("#viewer");
  $("#menu-body").addEventListener("click", e => {
    const b = e.target.closest(".dish__photo"); if (!b) return;
    $("#viewer-img").src = `img/dishes/${b.dataset.img}-1200.webp`;
    $("#viewer-img").alt = b.dataset.name;
    $("#viewer-title").textContent = b.dataset.name;
    $("#viewer-desc").textContent = b.dataset.desc;
    $("#viewer-price").textContent = b.dataset.price;
    viewer.showModal();
  });
  $(".viewer__close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

  $("#sides-list").innerHTML = SIDES.map(s => `<li>${s}</li>`).join("");
  $("#sauces-list").innerHTML = SAUCES.map(s => `<li>${s}</li>`).join("");
  $("#year").textContent = new Date().getFullYear();

  if (current) { apply(current); closeGate(); } else { apply("dhaka"); openGate(); }
})();
