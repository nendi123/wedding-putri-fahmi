/**
 * ============================================================
 * WEDDING INVITATION — MAIN SCRIPT
 * Putri & Fahmi · Musik · Scroll lock · Animasi · Gallery · RSVP
 * ============================================================
 */
(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  if (!CFG) {
    console.error("config.js belum dimuat.");
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const audio = $("#bg-music");
  const musicBtn = $("#music-btn");
  const nowPlaying = $("#now-playing");
  const invitationContent = $("#invitation-content");

  let invitationOpened = false;
  let galleryIndex = 0;

  /* ============================================================
     1. APPLY CONFIG → DOM
     ============================================================ */
  function applyConfig() {
    const { bride, groom, images } = CFG;
    const coupleShort = `${bride.nickname} & ${groom.nickname}`;

    const setImg = (id, src) => {
      const el = $(id);
      if (el && src) el.src = src;
    };

    setImg("#img-cover", images.cover);
    setImg("#img-logo-cover", images.logoCover);
    setImg("#img-opening", images.opening);
    setImg("#img-logo-names", images.logoNames);
    setImg("#img-bismillah", images.bismillah);
    setImg("#img-title-bride", images.titleBride);
    setImg("#img-title-groom", images.titleGroom);
    setImg("#img-bride", images.bride);
    setImg("#img-groom", images.groom);
    setImg("#img-story-1", images.story1);
    setImg("#img-story-2", images.story2);
    setImg("#img-title-story", images.titleStory);
    setImg("#img-save", images.saveTheDate);
    setImg("#img-title-save", images.titleSaveTheDate);
    setImg("#img-gp1", images.galleryPreview1);
    setImg("#img-gp2", images.galleryPreview2);
    setImg("#img-gallery-names", images.titleGalleryNames);
    setImg("#img-title-rsvp", images.titleRsvp);
    setImg("#img-title-wishes", images.titleWishes);
    setImg("#img-title-gift", images.titleGift);
    setImg("#img-title-see-you", images.titleSeeYou);
    setImg("#img-footer", images.footer);

    $("#gallery-couple-names").innerHTML = `${bride.nickname} &amp; ${groom.nickname}`;
    $("#footer-names").textContent = coupleShort;
    document.title = `${bride.nickname} & ${groom.nickname} — Wedding Invitation`;

    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to") || CFG.defaultGuest;
    $("#guest-name").textContent = guest;
    $("#rsvp-name").value = params.get("to") ? guest : "";

    $("#profile-salam").textContent = CFG.profile.salam;
    $("#profile-invite").textContent = CFG.profile.invite;

    $("#bride-fullname").textContent = bride.fullName;
    $("#bride-caption").textContent = bride.caption;
    $("#bride-ig-handle").textContent = `@${bride.instagram}`;
    $("#bride-ig").href = `https://instagram.com/${bride.instagram}`;

    $("#groom-fullname").textContent = groom.fullName;
    $("#groom-caption").textContent = groom.caption;
    $("#groom-ig-handle").textContent = `@${groom.instagram}`;
    $("#groom-ig").href = `https://instagram.com/${groom.instagram}`;

    $("#date-big").textContent = CFG.weddingDateBig;
    $("#footer-date").textContent = CFG.weddingDateShort;
    $("#rsvp-intro").textContent = CFG.rsvpIntro;
    $("#gift-intro").textContent = CFG.giftIntro;

    const storyEl = $("#story-chapters");
    storyEl.innerHTML = CFG.story.chapters
      .map(
        (ch) => `
      <article class="story-chapter">
        <h3 class="story-chapter__title">${ch.title}</h3>
        <p class="story-chapter__body">${ch.body}</p>
      </article>`
      )
      .join("");
    $("#story-quote").textContent = `“${CFG.story.quote}”`;

    renderEvents();

    $("#location-name").textContent = CFG.location.name;
    $("#location-address").textContent = CFG.location.address;
    $("#btn-maps").href = CFG.location.mapsUrl;

    if (CFG.invitees) {
      $("#invitees-title").textContent = CFG.invitees.title;
      const inviteesName = $("#invitees-name");
      if (inviteesName) inviteesName.textContent = CFG.invitees.name || "";
      $("#invitees-text").textContent = CFG.invitees.text;
    }

    $("#music-source").src = CFG.music.src;
    audio.load();
    $("#now-playing-text").textContent =
      `Now playing: ${CFG.music.title} — ${CFG.music.artist}`;

    renderGifts();
    renderGiftAddress();

    $("#crafted-by").textContent = CFG.craftedBy;

    renderGallery();
  }

  function renderEvents() {
    const wrap = $("#events-list");
    const { akad, reception } = CFG.events;

    wrap.innerHTML = [akad, reception]
      .map(
        (ev) => `
      <div class="event-block">
        <p class="event-title">${ev.title}</p>
        <p class="event-detail">${ev.day}<br>${ev.time}</p>
      </div>`
      )
      .join("");
  }

  function renderGifts() {
    const wrap = $("#gift-cards");
    wrap.innerHTML = CFG.gifts
      .map(
        (g) => `
        <div class="gift-card">
          <p class="gift-card__bank">${g.bank}</p>
          <p class="gift-card__number">${g.number}</p>
          <p class="gift-card__holder">${g.holder}</p>
          <button type="button" class="btn-copy" data-copy="${escapeAttr(g.number)}">COPY</button>
        </div>`
      )
      .join("");

    wrap.addEventListener("click", async (e) => {
      const btn = e.target.closest(".btn-copy");
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast();
      } catch {
        const ta = document.createElement("textarea");
        ta.value = btn.dataset.copy;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast();
      }
    });
  }

  function renderGiftAddress() {
    const el = $("#gift-address");
    if (!CFG.giftAddress) {
      el.innerHTML = "";
      return;
    }

    const addresses = CFG.giftAddress.addresses
      ? CFG.giftAddress.addresses
      : CFG.giftAddress.address
        ? [CFG.giftAddress.address]
        : [];

    el.innerHTML = `
      <p class="gift-address__title">${CFG.giftAddress.title}</p>
      ${addresses
        .map((addr) => `<p class="gift-address__text">${addr}</p>`)
        .join("")}`;
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
  }

  function showToast() {
    const toast = $("#copy-toast");
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  /* ---------- Gallery (page + horizontal snap) ---------- */
  function updateGalleryCounter() {
    const el = $("#gallery-counter");
    if (!el) return;
    const total = (CFG.images.gallery || []).length || 1;
    el.textContent = `${galleryIndex + 1} / ${total}`;
  }

  function renderGallery() {
    const track = $("#gallery-track");
    if (!track) return;

    track.innerHTML = (CFG.images.gallery || [])
      .map(
        (src, i) => `
      <figure class="gallery-slide" data-index="${i}">
        <img src="${src}" alt="Gallery ${i + 1}" loading="${i === 0 ? "eager" : "lazy"}" />
      </figure>`
      )
      .join("");

    track.addEventListener(
      "scroll",
      () => {
        const width = track.clientWidth || 1;
        const next = Math.round(track.scrollLeft / width);
        if (next !== galleryIndex) {
          galleryIndex = Math.max(
            0,
            Math.min(next, (CFG.images.gallery || []).length - 1)
          );
          updateGalleryCounter();
        }
      },
      { passive: true }
    );

    updateGalleryCounter();
  }

  function openGallery() {
    const page = $("#gallery-overlay");
    const track = $("#gallery-track");
    if (!page || !track) return;

    page.hidden = false;
    document.body.style.overflow = "hidden";
    galleryIndex = 0;
    track.scrollLeft = 0;
    updateGalleryCounter();

    requestAnimationFrame(() => {
      page.classList.add("is-open");
      track.focus({ preventScroll: true });
    });
  }

  function closeGallery() {
    const page = $("#gallery-overlay");
    if (!page) return;

    page.classList.remove("is-open");
    window.setTimeout(() => {
      page.hidden = true;
      if (invitationOpened) document.body.style.overflow = "";
    }, 450);
  }

  function navGallery(dir) {
    const track = $("#gallery-track");
    const total = (CFG.images.gallery || []).length;
    if (!track || !total) return;
    galleryIndex = (galleryIndex + dir + total) % total;
    track.scrollTo({
      left: galleryIndex * track.clientWidth,
      behavior: "smooth",
    });
    updateGalleryCounter();
  }

  /* ============================================================
     2. MUSIC
     ============================================================ */
  async function playMusic() {
    try {
      await audio.play();
      musicBtn.setAttribute("aria-pressed", "true");
      if (!invitationOpened) nowPlaying.hidden = false;
    } catch (err) {
      console.warn("Autoplay blocked:", err);
      musicBtn.setAttribute("aria-pressed", "false");
    }
  }

  function pauseMusic() {
    audio.pause();
    musicBtn.setAttribute("aria-pressed", "false");
  }

  function toggleMusic() {
    if (audio.paused) playMusic();
    else pauseMusic();
  }

  /* ============================================================
     3. OPEN INVITATION — langsung ke halaman berikutnya
     ============================================================ */
  function openInvitation() {
    if (invitationOpened) return;
    invitationOpened = true;

    const pageOpen = $("#page-open");
    const cover = $("#cover");
    const opening = $("#opening");
    const profile = $("#profile");
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    nowPlaying.hidden = true;
    playMusic();

    // Langsung tutup Cover & Opening, masuk ke konten undangan
    [cover, opening].forEach((el) => {
      if (!el) return;
      el.classList.add("is-closed");
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("data-section");
    });

    document.body.classList.remove("is-locked");
    invitationContent.classList.remove("is-hidden");
    invitationContent.setAttribute("aria-hidden", "false");
    invitationContent.classList.add("is-page-enter");

    window.scrollTo(0, 0);
    if (profile) {
      profile.scrollIntoView({ behavior: "auto", block: "start" });
    }
    observeReveals();
    buildScrollDots();

    const cleanup = () => {
      invitationContent.classList.remove("is-page-enter");
      if (pageOpen) {
        pageOpen.classList.remove("is-active");
        pageOpen.hidden = true;
        pageOpen.setAttribute("aria-hidden", "true");
      }
    };

    if (reduceMotion || !pageOpen) {
      cleanup();
      return;
    }

    // Overlay page-turn singkat di atas halaman berikutnya
    pageOpen.hidden = false;
    pageOpen.setAttribute("aria-hidden", "false");
    void pageOpen.offsetWidth;
    pageOpen.classList.add("is-active");
    window.setTimeout(cleanup, 900);
  }

  /* ============================================================
     4. SCROLL REVEAL + DOTS
     ============================================================ */
  function observeReveals() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  function buildScrollDots() {
    const nav = $("#scroll-dots");
    const sections = $$("[data-section]").filter(
      (el) => !el.classList.contains("is-closed")
    );

    // Hindari double-binding jika dipanggil ulang setelah open
    const freshNav = nav.cloneNode(false);
    nav.parentNode.replaceChild(freshNav, nav);
    freshNav.id = "scroll-dots";

    freshNav.innerHTML = sections
      .map(
        (s, i) =>
          `<button type="button" data-dot="${i}" data-target="${s.id}" aria-label="Section ${i + 1}"></button>`
      )
      .join("");

    freshNav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dot]");
      if (!btn) return;
      const target = document.getElementById(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });

    const dots = $$("[data-dot]", freshNav);
    const sectionIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          dots.forEach((d) =>
            d.classList.toggle("is-active", d.dataset.target === id)
          );
          const isDark = entry.target.id === "wishes";
          document.body.classList.toggle("on-dark", isDark);
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((s) => sectionIo.observe(s));
    if (dots[0]) dots[0].classList.add("is-active");
  }

  /* ============================================================
     5. RSVP / WISHES
     ============================================================ */
  const STORAGE_KEY = "wedding_wishes_putri_fahmi_v1";

  function getLocalWishes() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveLocalWish(wish) {
    const list = getLocalWishes();
    list.unshift(wish);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function renderWishes(list) {
    const el = $("#wishes-list");
    if (!list || !list.length) {
      el.innerHTML =
        '<p class="wishes-empty">Belum ada ucapan. Jadilah yang pertama!</p>';
      return;
    }
    el.innerHTML = list
      .map(
        (w) => `
      <article class="wish-item">
        <p class="wish-name">${escapeHtml(w.name)}</p>
        <p class="wish-text">${escapeHtml(w.wishes || w.attendance || "")}</p>
      </article>`
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function neonApiUrl() {
    return (CFG.rsvp && CFG.rsvp.apiUrl) || "/api/rsvp";
  }

  async function loadWishes() {
    const mode = CFG.rsvp.mode;
    if (mode === "appscript" && CFG.rsvp.appscriptUrl.includes("YOUR_SCRIPT")) {
      renderWishes(getLocalWishes());
      return;
    }

    try {
      if (mode === "neon") {
        const res = await fetch(neonApiUrl());
        if (!res.ok) throw new Error("Neon API error");
        const data = await res.json();
        renderWishes(Array.isArray(data) ? data : data.wishes || []);
        return;
      }
      if (mode === "appscript") {
        const res = await fetch(CFG.rsvp.appscriptUrl);
        const data = await res.json();
        renderWishes(Array.isArray(data) ? data : data.wishes || []);
        return;
      }
      if (mode === "supabase") {
        const { url, anonKey, table } = CFG.rsvp.supabase;
        const res = await fetch(
          `${url}/rest/v1/${table}?select=*&order=created_at.desc`,
          {
            headers: {
              apikey: anonKey,
              Authorization: `Bearer ${anonKey}`,
            },
          }
        );
        const data = await res.json();
        renderWishes(data);
        return;
      }
    } catch (err) {
      console.warn("Gagal load wishes, pakai local:", err);
    }
    renderWishes(getLocalWishes());
  }

  async function submitWish(payload) {
    const mode = CFG.rsvp.mode;

    if (
      mode === "local" ||
      (mode === "appscript" && CFG.rsvp.appscriptUrl.includes("YOUR_SCRIPT"))
    ) {
      saveLocalWish(payload);
      return { ok: true };
    }

    if (mode === "neon") {
      const res = await fetch(neonApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Neon API error");
      return { ok: true, wish: data.wish };
    }

    if (mode === "appscript") {
      await fetch(CFG.rsvp.appscriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      saveLocalWish(payload);
      return { ok: true };
    }

    if (mode === "supabase") {
      const { url, anonKey, table } = CFG.rsvp.supabase;
      const res = await fetch(`${url}/rest/v1/${table}`, {
        method: "POST",
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Supabase error");
      return { ok: true };
    }

    return { ok: false };
  }

  function initRsvpForm() {
    const form = $("#rsvp-form");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $("#form-status");
      const name = $("#rsvp-name").value.trim();
      const attEl = form.querySelector('input[name="attendance"]:checked');
      const att = attEl ? attEl.value : "";
      const guests = Number($("#rsvp-guests").value) || 1;
      const wishes = $("#rsvp-wishes").value.trim();

      if (!name || !att) {
        status.textContent = "Mohon lengkapi nama dan konfirmasi kehadiran.";
        return;
      }

      status.textContent = "Mengirim…";
      const payload = {
        name,
        attendance: att,
        guests: att === "Hadir" ? guests : 0,
        wishes:
          wishes ||
          (att === "Hadir"
            ? "Akan hadir. Selamat menempuh hidup baru!"
            : "Doa terbaik untuk kalian berdua."),
        created_at: new Date().toISOString(),
      };

      try {
        await submitWish(payload);
        status.textContent = "Terima kasih! Konfirmasi Anda sudah tersimpan.";
        form.reset();
        $("#rsvp-guests").value = "2";
        await loadWishes();
      } catch (err) {
        console.error(err);
        status.textContent = "Gagal mengirim. Coba lagi nanti.";
      }
    });
  }

  /* ============================================================
     6. COUNTDOWN
     ============================================================ */
  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const root = $("#countdown");
    if (!root || !CFG.weddingDate) return;

    const target = new Date(CFG.weddingDate).getTime();
    const now = Date.now();
    let diff = Math.max(0, target - now);

    const days = Math.floor(diff / 86400000);
    diff %= 86400000;
    const hours = Math.floor(diff / 3600000);
    diff %= 3600000;
    const minutes = Math.floor(diff / 60000);

    const daysEl = root.querySelector('[data-unit="days"]');
    const hoursEl = root.querySelector('[data-unit="hours"]');
    const minutesEl = root.querySelector('[data-unit="minutes"]');

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = pad2(hours);
    if (minutesEl) minutesEl.textContent = pad2(minutes);
  }

  function startCountdown() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ============================================================
     7. EVENT BINDINGS
     ============================================================ */
  function bindEvents() {
    $("#btn-open").addEventListener("click", openInvitation);

    $("#scroll-to-opening").addEventListener("click", () => {
      $("#opening").scrollIntoView({ behavior: "smooth" });
    });

    musicBtn.addEventListener("click", toggleMusic);

    $$(".btn-open-gallery").forEach((btn) =>
      btn.addEventListener("click", openGallery)
    );
    const galleryClose = $("#gallery-close");
    if (galleryClose) galleryClose.addEventListener("click", closeGallery);

    document.addEventListener("keydown", (e) => {
      const page = $("#gallery-overlay");
      if (!page || page.hidden) return;
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowLeft") navGallery(-1);
      if (e.key === "ArrowRight") navGallery(1);
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    applyConfig();
    bindEvents();
    startCountdown();
    initRsvpForm();
    loadWishes();

    observeReveals();
    buildScrollDots();

    if (CFG.rsvp.mode === "local" && getLocalWishes().length === 0) {
      [
        {
          name: "mommy",
          wishes: "happyness always yah...",
        },
        {
          name: "Intan",
          wishes:
            "semoga lancar sampai hari H... semoga menjadi keluarga sakinah, mawaddah, warohmah",
        },
        {
          name: "Ateu",
          wishes: "aseekkk nikah uyyyy",
        },
      ].forEach((w, i) =>
        saveLocalWish({
          ...w,
          attendance: "Hadir",
          guests: 1,
          created_at: new Date(Date.now() - i * 3600000).toISOString(),
        })
      );
      loadWishes();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
