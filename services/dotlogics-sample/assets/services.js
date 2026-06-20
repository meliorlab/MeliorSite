const navSecondary = document.querySelector(".secondry-navbar");
const stickyWrap = document.querySelector(".sticky-wrap");
const contentWrap = document.querySelector(".content-wrap");
const mainNav = document.querySelector(".header-container");
const topNavbarHeight = 77;
let isMainVisible = !0;
function recomputeSecondaryTrigger() {
  if (!stickyWrap || !navSecondary) return 0;
  return (
    stickyWrap.getBoundingClientRect().bottom -
    navSecondary.offsetHeight +
    window.pageYOffset
  );
}
function showMainNav(instant = !1) {
  if (!mainNav) return;
  gsap.killTweensOf(mainNav);
  gsap.to(mainNav, {
    y: 0,
    autoAlpha: 1,
    duration: instant ? 0 : 0.3,
    ease: "power2.out",
  });
  isMainVisible = !0;
}
function hideMainNav(instant = !1) {
  if (!mainNav) return;
  gsap.killTweensOf(mainNav);
  gsap.to(mainNav, {
    y: -100,
    autoAlpha: 0,
    duration: instant ? 0 : 0.6,
    ease: "power2.out",
  });
  isMainVisible = !1;
}
function syncMainSecondary(instant = !1, animateOnLoad = !1) {
  if (!mainNav || !navSecondary || !stickyWrap) return;
  const triggerPoint = recomputeSecondaryTrigger();
  const shouldShowSecondary = window.scrollY + topNavbarHeight >= triggerPoint;
  if (shouldShowSecondary && isMainVisible) {
    hideMainNav(instant && !animateOnLoad ? !1 : !1);
    navSecondary.classList.add("nav-fixed--secondary");
    navSecondary.style.top = topNavbarHeight + "px";
    if (contentWrap)
      contentWrap.style.paddingTop = navSecondary.offsetHeight + "px";
    gsap.set(navSecondary, { autoAlpha: 1, y: 0 });
  } else if (!shouldShowSecondary && !isMainVisible) {
    showMainNav(instant && !animateOnLoad ? !0 : !1);
    navSecondary.classList.remove("nav-fixed--secondary");
    navSecondary.removeAttribute("style");
    if (contentWrap) contentWrap.removeAttribute("style");
    gsap.set(navSecondary, { autoAlpha: 1, y: 0 });
  } else if (instant) {
    gsap.set(mainNav, {
      autoAlpha: isMainVisible ? 1 : 0,
      y: isMainVisible ? 0 : -100,
    });
    gsap.set(navSecondary, { autoAlpha: 1, y: 0 });
  }
}
let navSecondaryHeight = navSecondary?.getBoundingClientRect().height || 0;
let navSecondaryOrigPos = recomputeSecondaryTrigger();
function stickyNavInit() {
  if (!navSecondary || !contentWrap) return;
  const navSecondaryTop = navSecondary.getBoundingClientRect().top;
  if (navSecondaryTop <= topNavbarHeight) {
    navSecondary.classList.add("nav-fixed--secondary");
    navSecondary.style.top = topNavbarHeight + "px";
    contentWrap.style.paddingTop = navSecondaryHeight + "px";
  }
  if (window.scrollY + topNavbarHeight < navSecondaryOrigPos) {
    navSecondary.classList.remove("nav-fixed--secondary");
    navSecondary.removeAttribute("style");
    contentWrap.removeAttribute("style");
  }
}
function throttled(delay, fn) {
  let lastCall = 0;
  return function (...args) {
    const now = new Date().getTime();
    if (now - lastCall < delay) return;
    lastCall = now;
    return fn(...args);
  };
}
document.addEventListener("DOMContentLoaded", stickyNavInit);
window.addEventListener("scroll", throttled(200, stickyNavInit));
const FADE_DISTANCE = 120;
const OVERLAP_MARGIN = 12;
function getEndBuffer() {
  const viewportW = window.innerWidth;
  if (viewportW < 768) {
    return 12;
  } else if (viewportW < 1024) {
    return 18;
  } else {
    return 24;
  }
}
const wrapperElement = document.getElementById("stickyWrapper");
const listElement = document.getElementById("cardsList");
const headerElement = document.querySelector(".platform-card-header");
let maxScroll = 0;
let ticking = !1;
let lastVisibleCount = 4;
function getResponsiveVisibleRange() {
  const viewportW = window.innerWidth;
  if (viewportW < 768) {
    return { min: 2, max: 3 };
  } else if (viewportW < 1024) {
    return { min: 3, max: 4 };
  } else {
    return { min: 4, max: 6 };
  }
}
function calculateDimensions() {
  if (!listElement || !wrapperElement || !headerElement) return;
  const visibleRange = getResponsiveVisibleRange();
  const MIN_LAST_VISIBLE = visibleRange.min;
  const MAX_LAST_VISIBLE = visibleRange.max;
  const END_BUFFER = getEndBuffer();
  const viewportH = window.innerHeight;
  const headerHeight = headerElement.getBoundingClientRect().height;
  const firstCard = listElement.querySelector(".platform-card");
  const cardHeight = firstCard ? firstCard.offsetHeight : 100;
  const containerStyle = window.getComputedStyle(listElement);
  const rawGap =
    containerStyle.rowGap ||
    containerStyle.gap ||
    containerStyle.gridRowGap ||
    "8px";
  const gap = Math.max(0, parseFloat(rawGap)) || 8;
  const cardFullHeight = cardHeight + gap;
  const listHeight = listElement.scrollHeight;
  const totalCards = Math.max(0, listElement.children.length);
  const availableHeightForList = Math.max(0, viewportH - headerHeight);
  const possibleVisible = Math.floor(
    Math.max(0, (availableHeightForList - END_BUFFER) / cardFullHeight),
  );
  lastVisibleCount = Math.min(
    totalCards,
    Math.max(
      MIN_LAST_VISIBLE,
      Math.min(MAX_LAST_VISIBLE, possibleVisible || MIN_LAST_VISIBLE),
    ),
  );
  const computePrimaryMax = (visibleCount) => {
    const visibleCardsHeight = visibleCount * cardHeight;
    const internalGapsForVisible = Math.max(0, visibleCount - 1) * gap;
    const visiblePadding =
      visibleCardsHeight + internalGapsForVisible + END_BUFFER;
    return Math.max(
      0,
      listHeight - Math.max(0, availableHeightForList - visiblePadding),
    );
  };
  let primaryMax = computePrimaryMax(lastVisibleCount);
  const anchorIndex = Math.max(0, totalCards - lastVisibleCount);
  const anchorCard = listElement.children[anchorIndex];
  let allowedScrollBeforeOverlap = Number.POSITIVE_INFINITY;
  if (anchorCard) {
    const listRect = listElement.getBoundingClientRect();
    const anchorOffsetTop = anchorCard.offsetTop;
    const headerBottom = headerElement.getBoundingClientRect().bottom;
    allowedScrollBeforeOverlap = Math.max(
      0,
      Math.floor(
        listRect.top + anchorOffsetTop - (headerBottom + OVERLAP_MARGIN),
      ),
    );
  }
  while (
    primaryMax > allowedScrollBeforeOverlap &&
    lastVisibleCount > visibleRange.min
  ) {
    lastVisibleCount = Math.max(visibleRange.min, lastVisibleCount - 1);
    primaryMax = computePrimaryMax(lastVisibleCount);
    const newAnchorIndex = Math.max(0, totalCards - lastVisibleCount);
    const newAnchorCard = listElement.children[newAnchorIndex];
    if (newAnchorCard) {
      const listRect = listElement.getBoundingClientRect();
      const anchorOffsetTop = newAnchorCard.offsetTop;
      const headerBottom = headerElement.getBoundingClientRect().bottom;
      allowedScrollBeforeOverlap = Math.max(
        0,
        Math.floor(
          listRect.top + anchorOffsetTop - (headerBottom + OVERLAP_MARGIN),
        ),
      );
    } else {
      allowedScrollBeforeOverlap = Number.POSITIVE_INFINITY;
    }
  }
  maxScroll = Math.max(0, Math.min(primaryMax, allowedScrollBeforeOverlap));
  const viewportW = window.innerWidth;
  let finalMinHeight = viewportH + maxScroll;
  if (viewportW < 1024) {
    const totalScrollNeeded = Math.max(0, listHeight - availableHeightForList);
    maxScroll = totalScrollNeeded;
    finalMinHeight = viewportH + maxScroll;
  }
  wrapperElement.style.minHeight = `${Math.ceil(finalMinHeight)}px`;
}
function updateVisuals(scrollProgress) {
  const clamped = Math.max(0, Math.min(scrollProgress, maxScroll));
  gsap.to(listElement, { y: -clamped, duration: 0.5, ease: "power1.out" });
  const headerBottom = headerElement.getBoundingClientRect().bottom;
  const cards = Array.from(listElement.children);
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    if (i >= cards.length - lastVisibleCount) {
      gsap.to(card, {
        opacity: 1,
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
      });
      continue;
    }
    const distance = card.getBoundingClientRect().bottom - headerBottom;
    const fadeRatio = Math.max(0, Math.min(1, distance / FADE_DISTANCE));
    gsap.to(card, {
      opacity: fadeRatio,
      scale: 0.9 + 0.1 * fadeRatio,
      transformOrigin: "center",
      duration: 0.2,
      ease: "power2.out",
    });
  }
}
function handleScroll() {
  if (!wrapperElement) return;
  const wrapperRect = wrapperElement.getBoundingClientRect();
  const scrollProgress = Math.min(Math.max(0, -wrapperRect.top), maxScroll);
  updateVisuals(scrollProgress);
  ticking = !1;
}
function onScroll() {
  if (!ticking) {
    ticking = !0;
    requestAnimationFrame(handleScroll);
  }
}
window.addEventListener("scroll", onScroll);
window.addEventListener("resize", () => {
  gsap.set(listElement, { clearProps: "all" });
  Array.from(listElement.children).forEach((card) => {
    gsap.set(card, { clearProps: "all" });
  });
  calculateDimensions();
  handleScroll();
});
window.addEventListener("load", () => {
  calculateDimensions();
  handleScroll();
});
function init() {
  calculateDimensions();
  handleScroll();
  syncMainSecondary(!1, !0);
}
window.addEventListener(
  "resize",
  () => {
    calculateDimensions();
    onScroll();
  },
  { passive: !0 },
);
window.addEventListener("scroll", onScroll, { passive: !0 });
window.addEventListener("DOMContentLoaded", () => setTimeout(init, 90));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => setTimeout(init, 60)).catch(() => {});
}
if (document.readyState !== "loading") setTimeout(init, 80);
const observerOptions = { threshold: 0.3, rootMargin: "0px" };
const observer = new IntersectionObserver((entries, observer) => {
  const visibleEntries = entries
    .filter((e) => e.isIntersecting)
    .sort(
      (a, b) =>
        a.target.getBoundingClientRect().top -
        b.target.getBoundingClientRect().top,
    );
  visibleEntries.forEach((entry, i) => {
    setTimeout(() => {
      entry.target.classList.add("animate");
      observer.unobserve(entry.target);
    }, i * 100);
  });
}, observerOptions);
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".challenge-card")
    .forEach((card) => observer.observe(card));
});
(function () {
  const navLinks = document.querySelectorAll(
    ".nav--secondary .navigation a.nav-link",
  );
  const scrollContainer = document.querySelector(".nav--secondary .navigation");
  const leftArrow = document.querySelector(".nav-arrow--left");
  const rightArrow = document.querySelector(".nav-arrow--right");
  const sections = Array.from(document.querySelectorAll("section[id]"));
  if (!navLinks.length || !scrollContainer) return;
  function getNavbarOffset() {
    const navbar = document.querySelector(".nav--secondary");
    return navbar ? navbar.offsetHeight + 8 : 0;
  }
  function getScrollTargetTop(el) {
    const offset = getNavbarOffset();
    return Math.max(
      0,
      Math.round(el.getBoundingClientRect().top + window.pageYOffset - offset),
    );
  }
  function scrollToElement(el, attempt = 0) {
    if (!el) return;
    window.scrollTo({ top: getScrollTargetTop(el), behavior: "smooth" });
    if (attempt >= 2) return;
    window.setTimeout(() => {
      const targetOffset = Math.round(el.getBoundingClientRect().top);
      const navbarOffset = getNavbarOffset();
      if (Math.abs(targetOffset - navbarOffset) > 6)
        scrollToElement(el, attempt + 1);
    }, 220);
  }
  function getTargetFromLink(link) {
    const href = link.getAttribute("href") || "";
    const dt = link.dataset.target;
    if (dt)
      try {
        return document.querySelector(dt);
      } catch (e) {}
    if (href.startsWith("#") && href.length > 1)
      return document.getElementById(href.slice(1));
    return null;
  }
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetEl = getTargetFromLink(link);
      if (!targetEl) return;
      e.preventDefault();
      scrollToElement(targetEl);
      navLinks.forEach((a) => a.classList.remove("active"));
      link.classList.add("active");
      if (targetEl.id) history.replaceState(null, "", "#" + targetEl.id);
    });
  });
  if (sections.length) {
    function setActiveNavLink(id) {
      navLinks.forEach((a) => {
        const href = a.getAttribute("href") || "";
        const dt = a.dataset.target;
        if ((href && href === "#" + id) || (dt && dt === "#" + id)) {
          if (!a.classList.contains("active")) {
            navLinks.forEach((n) => n.classList.remove("active"));
            a.classList.add("active");
            const rect = a.getBoundingClientRect();
            const containerRect = scrollContainer.getBoundingClientRect();
            if (
              rect.left < containerRect.left ||
              rect.right > containerRect.right
            )
              a.scrollIntoView({
                behavior: "smooth",
                inline: "center",
                block: "nearest",
              });
          }
        }
      });
    }
    function updateActiveNav() {
      const activationLine = getNavbarOffset() + 40;
      let activeSection = null;
      let maxTop = -Infinity;
      sections.forEach((s) => {
        const top = s.getBoundingClientRect().top;
        if (top <= activationLine && top > maxTop) {
          maxTop = top;
          activeSection = s;
        }
      });
      if (activeSection) setActiveNavLink(activeSection.id);
    }
    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: !0 });
    window.addEventListener("resize", updateActiveNav, { passive: !0 });
  }
  function updateArrows() {
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
    leftArrow?.classList.toggle("hidden", scrollContainer.scrollLeft <= 0);
    rightArrow?.classList.toggle(
      "hidden",
      scrollContainer.scrollLeft >= maxScroll - 1,
    );
  }
  leftArrow?.addEventListener("click", () =>
    scrollContainer.scrollBy({ left: -200, behavior: "smooth" }),
  );
  rightArrow?.addEventListener("click", () =>
    scrollContainer.scrollBy({ left: 200, behavior: "smooth" }),
  );
  scrollContainer.addEventListener("scroll", updateArrows);
  window.addEventListener("resize", updateArrows);
  updateArrows();
})();
window.addEventListener("scroll", () => syncMainSecondary());
window.addEventListener("resize", () => syncMainSecondary(!0));
gsap.registerPlugin(ScrollTrigger);
document.fonts?.ready?.then(initSplit) || initSplit();
function initSplit() {
  const elements = document.querySelectorAll(".animated-text");
  elements.forEach((el) => {
    if (el.splitInstance) el.splitInstance.revert();
    const split = new SplitType(el, { types: "lines, words, chars" });
    el.splitInstance = split;
    split.lines.forEach((line) => {
      const wrap = document.createElement("div");
      wrap.className = "line-wrap";
      line.parentNode.insertBefore(wrap, line);
      wrap.appendChild(line);
    });
    gsap.from(split.lines, {
      yPercent: 100,
      autoAlpha: 0,
      ease: "power3.out",
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: el,
        start: "40% 100%",
        toggleActions: "play none none none",
        markers: !1,
      },
    });
  });
  ScrollTrigger.refresh();
}
window.addEventListener("resize", () => {
  clearTimeout(window.splitResizeTimer);
  window.splitResizeTimer = setTimeout(() => {
    initSplit();
  }, 300);
});
window.addEventListener("load", initSplit);
document.addEventListener("DOMContentLoaded", function () {
  const brandCards = document.querySelectorAll(".brand-card");
  brandCards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function (e) {
      if (window.getSelection().toString()) return;
      let imageSrc = "";
      let caseStudyUrl = "";
      const logoImg = this.querySelector(".card-logo img");
      if (logoImg) {
        imageSrc = logoImg.getAttribute("src");
      } else {
        const cardImg = this.querySelector(".card-img");
        if (cardImg) {
          imageSrc = cardImg.getAttribute("src");
        }
      }
      if (!imageSrc) return;
      if (imageSrc.includes("sound-logo")) {
        caseStudyUrl = "/case-studies/sound.php";
      } else if (
        imageSrc.includes("godfather-logo") ||
        imageSrc.includes("godfather-pizza-bg")
      ) {
        caseStudyUrl = "/case-studies/godfathers-pizza.php";
      } else if (
        imageSrc.includes("centralpro") ||
        imageSrc.includes("central-pro-bg")
      ) {
        caseStudyUrl = "/case-studies/central-pro-supply.php";
      } else if (imageSrc.includes("ddc")) {
        caseStudyUrl = "/case-studies/data-device-corporation.php";
      } else if (imageSrc.includes("behlman") || imageSrc.includes("Behlman")) {
        caseStudyUrl = "/case-studies/behlman.php";
      } else if (imageSrc.includes("mcdonald")) {
        caseStudyUrl = "/case-studies/ai-powered-medical-device.php";
      } else if (imageSrc.includes("clear-logo")) {
        caseStudyUrl = "/case-studies/the-internal-ai-knowledge.php";
      } else if (imageSrc.includes("ai-case-study-new")) {
        caseStudyUrl = "/case-studies/ai-powered-medical-device.php";
      } else if (imageSrc.includes("ai-case-study-5")) {
        caseStudyUrl = "/case-studies/the-internal-ai-knowledge.php";
      }
      if (caseStudyUrl) {
        window.location.href = caseStudyUrl;
      }
    });
  });
});
