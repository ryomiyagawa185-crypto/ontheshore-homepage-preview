(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 体験価格の自動切替：2027-01-01 0:00 JST 以降は ¥3,278 表示に変える（期限切れ価格を出し続けない）
  const DEADLINE = Date.parse("2027-01-01T00:00:00+09:00");
  const now = Date.now();
  if (now >= DEADLINE) {
    document.querySelectorAll("[data-offer-price]").forEach((el) => { el.textContent = "3,278"; });
    document.querySelectorAll("[data-offer-label]").forEach((el) => { el.textContent = "ヨガ・ピラティス体験"; });
    document.querySelectorAll("[data-dock-price]").forEach((el) => { el.textContent = "体験 ¥3,278"; });
    document.querySelectorAll("[data-final-note]").forEach((el) => { el.textContent = "ヨガ・ピラティス体験は3,278円（税込）。体験当日のご入会で入会金0円。"; });
  } else {
    const cd = document.querySelector("[data-countdown]");
    const d = cd && cd.querySelector("[data-cd-days]");
    const h = cd && cd.querySelector("[data-cd-hours]");
    const tick = () => {
      const left = DEADLINE - Date.now();
      if (left <= 0) { cd.hidden = true; return; }
      d.textContent = Math.floor(left / 864e5);
      h.textContent = Math.floor((left % 864e5) / 36e5);
    };
    // 残り31日以内のときだけ表示（煽りすぎない）
    if (cd && DEADLINE - now < 31 * 864e5) { cd.hidden = false; tick(); setInterval(tick, 60000); }
  }

  // ナビ：ヒーローを過ぎたら明るいガラスに、モバイルの予約ドックを出す
  const nav = document.querySelector("[data-nav]");
  const dock = document.querySelector("[data-dock]");
  const hero = document.querySelector(".hero");
  const darkSections = document.querySelectorAll(".hero,.numbers,.chapter-dark,.chapter-kick,.final");
  const onScroll = () => {
    const y = window.scrollY;
    if (dock && hero) dock.classList.toggle("is-shown", y > hero.offsetHeight * 0.6);
    if (nav) {
      let overDark = false;
      darkSections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= 26 && r.bottom >= 26) overDark = true;
      });
      nav.classList.toggle("is-light", !overDark);
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ヒーロー画像のゆるいパララックス
  const heroImg = document.querySelector(".hero-media img");
  if (heroImg && !reduced) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        heroImg.style.transform = `scale(${1.08 + y / 4000}) translateY(${y * 0.18}px)`;
        ticking = false;
      });
    }, { passive: true });
  }

  // 表示アニメーション
  const lines = document.querySelectorAll(".h-line");
  const items = document.querySelectorAll("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) {
    lines.forEach((el) => el.classList.add("is-in"));
    items.forEach((el) => el.classList.add("is-in"));
  } else {
    requestAnimationFrame(() => lines.forEach((el) => el.classList.add("is-in")));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => io.observe(el));
  }

  // CTA計測（GA4/GTM があれば dataLayer へ。無ければ何もしない）
  document.querySelectorAll("[data-cta]").forEach((a) => {
    a.addEventListener("click", () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "lp_cta_click", cta_position: a.dataset.cta, lp: "ontheshore-tachikawa" });
    });
  });
})();
