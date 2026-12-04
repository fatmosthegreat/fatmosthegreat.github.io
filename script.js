  const home = document.getElementById("home");
  const casePage = document.getElementById("case");
  const title = document.getElementById("case-title");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = null;
  const beatsEl = document.getElementById("beats");
  const bar = document.getElementById("bar");
  let io = null;

  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // A paragraph becomes sentences (so each can light up), with [[marked]] phrases highlighted.
  function para(text) {
    const p = el("p");
    text.split(/(?<=[.!?](?:\]\])?)\s+/).forEach((sentence, i) => {
      const s = el("span", "s");
      sentence.split(/\[\[|\]\]/).forEach((part, j) => {
        if (j % 2) s.appendChild(el("mark", null, part));
        else s.appendChild(document.createTextNode(part));
      });
      if (i) p.appendChild(document.createTextNode(" "));
      p.appendChild(s);
    });
    return p;
  }

  function featureEl(f) {
    const box = el("div", "feature " + f.type);
    if (f.type === "stat") {
      const num = el("span", "num", f.prefix + "0" + f.suffix);
      num.dataset.to = f.to; num.dataset.prefix = f.prefix; num.dataset.suffix = f.suffix;
      box.append(num, el("span", "cap", f.label));
    } else if (f.type === "timeline") {
      const ol = el("ol", "tl");
      if (f.fast) ol.style.setProperty("--step", "300ms");
      f.steps.forEach((t, k) => { const li = el("li", null, t); li.style.setProperty("--k", k); ol.appendChild(li); });
      box.appendChild(ol);
      if (f.note) box.appendChild(el("p", "tl-note", f.note));
    } else if (f.type === "quote") {
      box.className = "feature quote";
      box.textContent = f.text;
    } else if (f.type === "layers") {
      box.className = "feature";
      const ol = el("ol", "tl layers");
      f.items.forEach((it, k) => {
        const li = el("li"); li.style.setProperty("--k", k);
        li.append(el("span", "lyr", it[0]), el("span", null, it[1]));
        ol.appendChild(li);
      });
      box.appendChild(ol);
    } else if (f.type === "choice") {
      const no = el("div", "opt no"); no.append(el("span", "mk", "✕"), el("span", "t", f.no));
      const yes = el("div", "opt yes"); yes.append(el("span", "mk", "✓"), el("span", "t", f.yes));
      box.append(no, yes);
    } else if (f.type === "ticks") {
      box.className = "feature";
      const ul = el("ul", "ticks");
      f.items.forEach((t, k) => { const li = el("li", null, t); li.style.setProperty("--k", k); ul.appendChild(li); });
      box.append(ul);
      if (f.label) box.appendChild(el("p", "ticks-cap", f.label));
    }
    return box;
  }

  function countUp(root) {
    root.querySelectorAll(".num[data-to]").forEach((n) => {
      const to = +n.dataset.to, pre = n.dataset.prefix, suf = n.dataset.suffix;
      if (reduce.matches) { n.textContent = pre + to + suf; return; }
      const t0 = performance.now() + 250, dur = 1100;
      const tick = (t) => {
        const k = Math.max(0, Math.min(1, (t - t0) / dur));
        n.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 3))) + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function light(target) {
    target.classList.add("lit");
    if (target.classList.contains("feature")) countUp(target);
  }

  // Within a beat, things light strictly in reading order: label, title, sentences, visual, lesson.
  // Scrolling marks an item (and everything above it) ready; a short stagger then lights them in turn.
  function pump(sec) {
    if (sec._busy) return;
    const next = sec._items.find((el) => !el.classList.contains("lit"));
    if (!next || !next._ready) return;
    light(next);
    sec._busy = true;
    const wait = next.classList.contains("s") ? 160 : next.classList.contains("feature") ? 450 : 120;
    setTimeout(() => { sec._busy = false; pump(sec); }, wait);
  }
  function ready(el) {
    const sec = el._beat;
    if (!sec) { light(el); return; }
    const i = sec._items.indexOf(el);
    for (let k = 0; k <= i; k++) sec._items[k]._ready = true;
    pump(sec);
  }

  function buildStory(c) {
    beatsEl.innerHTML = "";
    c.beats.forEach((b, i) => {
      const sec = el("section", "beat");
      const k = el("span", "kicker reveal");
      k.append(el("b", null, String(i + 1).padStart(2, "0")), document.createTextNode(" / " + b[0]));
      const h = el("h2", "reveal" + (/^\[/.test(b[1]) ? " ph" : ""), b[1]);
      const body = el("div", "body");
      b[2].forEach((t) => body.appendChild(para(t)));
      sec.append(k, h, body);
      if (b[3]) [].concat(b[3]).forEach((f) => sec.appendChild(featureEl(f)));
      const l = c.lessons && c.lessons[i];
      if (l) {
        const box = el("div", "lesson reveal");
        const p = el("p");
        p.append(el("strong", null, l[0]), document.createTextNode(" "), el("span", "rest", l[1]));
        box.append(el("span", "lbl", "What I learnt"), p);
        sec.appendChild(box);
      }
      beatsEl.appendChild(sec);
    });
    if (io) io.disconnect();
    const targets = [];
    beatsEl.querySelectorAll(".beat").forEach((sec) => {
      sec._items = [...sec.querySelectorAll(".kicker, h2, .s, .feature, .lesson")];
      sec._items.forEach((el) => { el._beat = sec; targets.push(el); });
    });
    if (reduce.matches || !("IntersectionObserver" in window)) { targets.forEach(light); return; }
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { ready(e.target); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -20% 0px" });
    targets.forEach((t) => io.observe(t));
  }

  function updateBar() {
    if (casePage.hidden) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? Math.min(1, scrollY / max) * 100 : 100) + "%";
    // Near the bottom, lines can't climb to mid-screen, so light whatever is left.
    if (max - scrollY < 40) casePage.querySelectorAll(".beat").forEach((sec) => { if (sec._items && sec._items.length) ready(sec._items[sec._items.length - 1]); });
  }
  addEventListener("scroll", updateBar, { passive: true });
  addEventListener("resize", updateBar);

  function restart(root) {
    // Replay the arrival animation each time a view is shown.
    root.querySelectorAll(".rise").forEach((el) => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
  }

  function render(id) {
    const c = cases[id];
    if ((c ? id : null) === current) return;
    current = c ? id : null;
    home.hidden = !!c;
    casePage.hidden = !c;
    if (c) {
      casePage.className = c.tone;
      title.textContent = c.title;
      document.getElementById("case-summary").textContent = c.summary;
      document.getElementById("case-role").textContent = c.role;
      document.getElementById("case-when").textContent = c.when;
      document.getElementById("case-tools").textContent = c.tools;
      buildStory(c);
      document.title = c.title + " · Amos Ng";
      restart(casePage);
      requestAnimationFrame(updateBar);
    } else {
      document.title = "Amos Ng";
      restart(home);
    }
    window.scrollTo(0, 0);
  }

  function hashId() { return location.hash.replace("#", ""); }

  // Navigate with a view transition; the word you clicked becomes the case title.
  function go(id, fromEl) {
    const swap = () => { history.pushState(null, "", id ? "#" + id : location.pathname + location.search); render(id); };
    if (!document.startViewTransition || reduce.matches) { swap(); return; }
    let toEl = null;
    if (fromEl && cases[id]) fromEl.style.viewTransitionName = "case-title";
    if (!cases[id] && current) {
      title.style.viewTransitionName = "case-title";
      toEl = home.querySelector('.case-link[data-case="' + current + '"]');
    }
    const t = document.startViewTransition(() => {
      if (fromEl) fromEl.style.viewTransitionName = "";
      swap();
      if (cases[id]) title.style.viewTransitionName = "case-title";
      else { title.style.viewTransitionName = ""; if (toEl) toEl.style.viewTransitionName = "case-title"; }
    });
    t.finished.finally(() => { title.style.viewTransitionName = ""; if (toEl) toEl.style.viewTransitionName = ""; });
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (a.classList.contains("case-link")) { e.preventDefault(); go(a.dataset.case, a.closest("#home") ? a : null); }
    else if (a.hasAttribute("data-back")) { e.preventDefault(); go("", null); }
  });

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

  // Every case as plain text, visually hidden, so in-browser AI assistants that only read the open page still see it all.
  (function agentCopy() {
    const plain = (t) => t.replace(/\[\[|\]\]/g, "");
    const featText = (f) => ({
      stat: () => f.prefix + f.to + f.suffix + " " + f.label,
      timeline: () => f.steps.join(" → ") + (f.note ? ". " + f.note : ""),
      quote: () => "“" + f.text + "”",
      layers: () => f.items.map((it) => it[0] + ": " + it[1]).join(". "),
      choice: () => "Rather than: " + f.no + ". Chose: " + f.yes + ".",
      ticks: () => f.items.join(", ") + (f.label ? ". " + f.label : ""),
    }[f.type] || (() => ""))();
    const box = el("section");
    box.setAttribute("aria-label", "Plain-text version of the case studies");
    box.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
    Object.keys(cases).forEach((id) => {
      const c = cases[id];
      box.appendChild(el("h2", null, "Case study: " + c.title));
      box.appendChild(el("p", null, c.summary + " Role: " + c.role + ". When: " + c.when + ". Tools: " + c.tools + "."));
      c.beats.forEach((b, i) => {
        box.appendChild(el("h3", null, (i + 1) + ". " + b[0] + ": " + b[1]));
        b[2].forEach((t) => box.appendChild(el("p", null, plain(t))));
        if (b[3]) [].concat(b[3]).forEach((f) => { const t = featText(f); if (t) box.appendChild(el("p", null, t)); });
        const l = c.lessons && c.lessons[i];
        if (l) box.appendChild(el("p", null, "What I learnt: " + l[0] + " " + l[1]));
      });
    });
    document.body.appendChild(box);
  })();

  window.addEventListener("popstate", () => render(hashId()));
  window.addEventListener("hashchange", () => render(hashId()));
  render(hashId());

  // On a fresh visit to the home page, open on the name alone, centred, then glide up as the rest fades in.
  (function heroIntro() {
    if (!home || home.hidden || reduce.matches) return;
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
