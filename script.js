  const home = document.getElementById("home");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  // The stories used to live at hash links on this page; send old links to their own pages.
  const moved = { farming: "farm.html", legacy: "etl.html" };
  function redirect() { const page = moved[location.hash.slice(1)]; if (page) location.replace(page); }
  redirect();
  window.addEventListener("hashchange", redirect);

  // Tap bloom: a soft wash spreads from the touch point.
  document.addEventListener("pointerdown", (e) => {
    const a = e.target.closest(".ln");
    if (!a || reduce.matches) return;
    const r = a.getBoundingClientRect();
    const s = document.createElement("span");
    s.className = "tap";
    s.style.setProperty("--x", (e.clientX - r.left) + "px");
    s.style.setProperty("--y", (e.clientY - r.top) + "px");
    a.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  });

  // On a fresh visit to the home page, open on the name alone, centred, then glide up as the rest fades in.
  (function heroIntro() {
    if (!home || reduce.matches) return;
    const hero = [...home.querySelectorAll(".hero")];
    const after = [...home.querySelectorAll(".after")];
    home.classList.add("opening", "hold", "wait");
    const start = () => {
      if (start.done) return; start.done = true;
      const top = hero[0].getBoundingClientRect().top, bottom = hero[hero.length - 1].getBoundingClientRect().bottom;
      const dy = Math.round(innerHeight / 2 - (top + bottom) / 2);
      hero.forEach((el) => { el.style.transition = "none"; el.style.translate = "0 " + Math.max(0, dy) + "px"; });
      after.forEach((el, k) => { el.style.animationDelay = (250 + k * 130) + "ms"; });
      void home.offsetWidth;
      hero.forEach((el) => { el.style.transition = ""; });
      home.classList.remove("hold");
      setTimeout(() => {
        hero.forEach((el) => { el.style.translate = "0 0"; });
        home.classList.remove("wait");
        setTimeout(() => { after.forEach((el) => { el.style.animationDelay = ""; }); hero.forEach((el) => { el.style.translate = ""; }); }, 2200);
      }, 850);
    };
    // Measure once the typeface has loaded, so the centring is exact (never wait more than a moment).
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
    setTimeout(start, 350);
  })();
