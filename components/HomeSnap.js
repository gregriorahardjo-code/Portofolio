"use client";

import { useEffect } from "react";

// Stacked-card scrolling: each slide sticks to the top while the next one
// slides up over it, and the covered slide shrinks and dims as it is thrown back.
export default function HomeSnap() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("stack");
    const slides = [...document.querySelectorAll(".slide")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const layout = () => {
      const vh = window.innerHeight;
      const desktop = window.innerWidth > 860;
      slides.forEach((el) => {
        const wrap = el.querySelector(":scope > .wrap");
        // reset any earlier fit
        el.style.top = "0px";
        if (wrap) {
          wrap.style.transform = "";
          wrap.style.height = "";
          wrap.style.transformOrigin = "";
        }
        if (desktop && wrap) {
          // shrink the content just enough that every slide fits one screen exactly
          const cs = getComputedStyle(el);
          const avail = vh - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
          const h = wrap.offsetHeight;
          if (h > avail) {
            const k = Math.max(0.55, avail / h);
            wrap.style.height = `${avail}px`;
            wrap.style.transformOrigin = "top center";
            wrap.style.transform = `scale(${k})`;
          }
        }
        const h = el.offsetHeight;
        el.style.top = h > vh ? `${vh - h}px` : "0px";
      });
      update();
    };

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      slides.forEach((el, i) => {
        const next = slides[i + 1];
        const inner = el.firstElementChild;
        if (!next || !inner || reduce) return;
        const top = next.getBoundingClientRect().top;
        // progress 0 -> 1 as the next card travels from the bottom edge to the top
        const p = Math.min(1, Math.max(0, 1 - top / vh));
        el.style.setProperty("--p", p.toFixed(3));
        el.classList.toggle("covered", p >= 0.999); // hidden behind the next card: skip painting it
        el.classList.toggle("moving", p > 0 && p < 0.999);
      });
    };

    // ---------- hard-stop paging: one gesture = exactly one slide ----------
    let animating = false;
    let queued = null; // a link clicked mid-slide runs as soon as the slide lands
    let lastWheel = 0;
    let settle = 0;
    let positions = [];

    const canHijack = () => {
      const vh = window.innerHeight;
      return window.innerWidth > 860 && slides.every((el) => el.offsetHeight <= vh + 2);
    };

    const computePositions = () => {
      // sticky elements report a moving offsetTop, so sum the heights instead
      let acc = 0; // the hero is the first thing on the page
      positions = slides.map((el) => {
        const y = acc;
        acc += el.offsetHeight;
        return y;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max - positions[positions.length - 1] > 8) positions.push(max); // footer stop
    };

    const current = () => {
      const y = window.scrollY;
      let best = 0;
      positions.forEach((pos, i) => {
        if (Math.abs(pos - y) < Math.abs(positions[best] - y)) best = i;
      });
      return best;
    };

    const goTo = (i) => {
      i = Math.max(0, Math.min(positions.length - 1, i));
      const from = window.scrollY;
      const to = positions[i];
      if (Math.abs(to - from) < 2) return;
      animating = true;
      const dur = reduce ? 1 : 650;
      const t0 = performance.now();
      const ease = (t) => 1 - Math.pow(1 - t, 4);
      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        window.scrollTo(0, from + (to - from) * ease(t));
        if (t < 1) requestAnimationFrame(step);
        else {
          animating = false;
          lastWheel = performance.now();
          if (queued) {
            const id = queued;
            queued = null;
            goToId(id);
          }
        }
      };
      requestAnimationFrame(step);
    };

    const move = (dir) => {
      if (animating) return;
      computePositions();
      goTo(current() + dir);
    };

    // jump to a slide by id (nav links, dots, buttons) using the same hard-stop animation
    const goToId = (id) => {
      const i = slides.findIndex((el) => el.id === id);
      if (i < 0) return false;
      computePositions();
      if (animating) {
        queued = id;
        return true;
      }
      // far away: skip the slides in between and slide in from the neighbour
      const from = current();
      if (canHijack() && Math.abs(i - from) > 1) window.scrollTo(0, positions[i > from ? i - 1 : i + 1]);
      goTo(i);
      return true;
    };

    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const href = a.getAttribute("href") || "";
      const m = href.match(/^(?:\/)?#([\w-]+)$/);
      if (!m) return;
      if (goToId(m[1])) {
        e.preventDefault();
        e.stopPropagation();
        document.querySelector(".site-nav ul")?.classList.remove("open");
      }
    };
    const onGoto = (e) => goToId(e.detail);

    // while the project drawer is open, only the drawer may scroll
    const drawer = () => document.querySelector("dialog[open]");

    const onWheel = (e) => {
      const d = drawer();
      if (d) {
        const panel = d.querySelector(".drawer-panel");
        if (!panel?.contains(e.target) || panel.scrollHeight <= panel.clientHeight) e.preventDefault();
        return;
      }
      if (!canHijack()) return;
      if (e.ctrlKey) return; // pinch zoom
      e.preventDefault();
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      if (animating) return;
      // ignore trackpad inertia: only start a new page after a short pause in wheel events
      if (gap < 140) {
        if (!onWheel.fresh) return;
      }
      if (Math.abs(e.deltaY) < 4) return;
      onWheel.fresh = false;
      move(e.deltaY > 0 ? 1 : -1);
    };
    onWheel.fresh = true;
    // mark a "fresh" gesture once the wheel has been quiet
    const quiet = setInterval(() => {
      if (performance.now() - lastWheel > 140) onWheel.fresh = true;
    }, 60);

    const onKey = (e) => {
      if (!canHijack() || drawer()) return;
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) return;
      const k = e.key;
      if (k === "ArrowDown" || k === "PageDown" || (k === " " && !e.shiftKey)) {
        e.preventDefault();
        move(1);
      } else if (k === "ArrowUp" || k === "PageUp" || (k === " " && e.shiftKey)) {
        e.preventDefault();
        move(-1);
      } else if (k === "Home") {
        e.preventDefault();
        computePositions();
        goTo(0);
      } else if (k === "End") {
        e.preventDefault();
        computePositions();
        goTo(positions.length - 1);
      }
    };

    let touchY = null;
    // let sliders be dragged by finger without changing slide
    const onSlider = (e) => e.target.closest && e.target.closest('input[type="range"]');
    const onTouchStart = (e) => {
      touchY = onSlider(e) || drawer() ? null : e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (!onSlider(e) && !drawer() && canHijack() && e.cancelable) e.preventDefault();
    };
    const onTouchEnd = (e) => {
      if (touchY === null || !canHijack()) return;
      const dy = touchY - e.changedTouches[0].clientY;
      touchY = null;
      if (Math.abs(dy) > 40) move(dy > 0 ? 1 : -1);
    };

    // dragging the scrollbar / anchor jumps: settle onto the nearest slide, never half-way
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      if (animating || !canHijack()) return;
      clearTimeout(settle);
      settle = setTimeout(() => {
        computePositions();
        goTo(current());
      }, 160);
    };

    layout();
    computePositions();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      layout();
      computePositions();
    });
    window.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("click", onClick, true);
    window.addEventListener("goto-slide", onGoto);
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("load", layout);
    document.fonts?.ready.then(() => {
      layout();
      computePositions();
    });
    const t = setTimeout(() => {
      layout();
      computePositions();
      // arrived from another page with a #hash (e.g. /#projects)
      const h = window.location.hash.replace("#", "");
      if (h && canHijack()) {
        const i = slides.findIndex((el) => el.id === h);
        if (i >= 0) window.scrollTo(0, positions[i]);
      }
    }, 600);
    return () => {
      clearTimeout(t);
      clearTimeout(settle);
      clearInterval(quiet);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("goto-slide", onGoto);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      root.classList.remove("stack");
      slides.forEach((el) => {
        el.style.top = "";
        el.style.removeProperty("--p");
        el.classList.remove("covered", "moving");
      });
    };
  }, []);
  return null;
}
