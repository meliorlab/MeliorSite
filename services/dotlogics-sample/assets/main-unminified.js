// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ===== SPLASH SCREEN & HERO ANIMATION =====
const hero = document.querySelector(".hero");
const whiteBgLogo = document.querySelector(".white-bg-logo");
const heroContentWrapper = document.querySelector(".hero-content-wraper-outer");

let htl = gsap.timeline();
if (hero) {
    gsap.set(".hero", { opacity: 1 });
}

if (document.querySelector(".home")) {
    gsap.set(".header-container .right-side", { autoAlpha: 0 });
}

// Initially set logo visible and smooth
if (whiteBgLogo) {
    gsap.set(".white-bg-logo", { 
        opacity: 1,
        scale: 1,
        force3D: true // Hardware acceleration
    });

    // Hold the splash screen initially - slower and smoother
    htl.to(".white-bg-logo", {
        duration: 1.2,
        ease: "none",
    });
}

// Show clip-container early so it's ready for animation
if (document.querySelector(".clip-container")) {
    htl.set(".clip-container", { opacity: 1, visibility: "visible" }, "-=0.2");
    
    // Start clip animation immediately - overlapping with logo
    htl.fromTo(
        ".clip-container",
        {
            clipPath: "polygon(40% 100%, 60% 100%, 60% 100%, 40% 100%)",
            y: "50%",
            zIndex: 10,
        },
        {
            clipPath: "polygon(30% 30%, 70% 30%, 70% 70%, 30% 70%)",
            y: "0%",
            duration: 1.8,
            ease: "power2.inOut",
        },
        "-=0.1" // Start just after clip-container is visible
    );

    // Fade out logo WHILE clip animation is running - slower and smoother fade
    if (whiteBgLogo) {
        htl.to(".white-bg-logo", {
            scale: 1.05,
            opacity: 0,
            duration: 0.9,
            ease: "power2.inOut",
            force3D: true
        }, "-=1.5"); // Start early in the clip animation
    }

    // Transition hero background during animation
    if (hero) {
        htl.to(".hero", {
            background: "transparent",
            duration: 0.3,
        }, "-=1.3");
    }

    htl.to(
        ".clip-container",
        {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 1,
            ease: "power2.inOut",
        },
        "-=0.5"
    );
}

// Show hero content
if (heroContentWrapper) {
    htl.set(".hero-content-wraper-outer", { opacity: 1, visibility: "visible" }, "-=1");
}

// ===== SPLIT TEXT ANIMATION =====
if (document.querySelector(".reveal-lines")) {
    const split = new SplitType(".reveal-lines", {
        types: "lines",
        tagName: "span",
    });

    split.lines.forEach((line) => {
        const wrapper = document.createElement("span");
        wrapper.classList.add("line-wrapper");
        line.parentNode.insertBefore(wrapper, line);
        wrapper.appendChild(line);
    });

    htl.fromTo(
        split.lines,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.6, stagger: 0.2 }
    );
}

// ===== HEADER AND TRUSTED BY ANIMATION =====
if (document.querySelector(".home")) {
    htl.fromTo(
        ".header-container,.header-container .right-side,.trusted-by-section",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.2, ease: "ease-in" },
        ">"
    );
} else {
    gsap.fromTo(
        ".header-container,.trusted-by-section",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.2, delay: 0.2, ease: "ease-in" }
    );
}

// ===== MENU AND NAVIGATION =====
const burger = document.querySelector(".menu-btn-1");
const nav = document.querySelector(".nav-menu");
const logoImg = document.querySelector("#logo-img");
const whiteLogoImg = document.querySelector(".header .white-logo img");
const darkLogoImg = document.querySelector(".header .dark-logo img");
const lightLogoSrc = whiteLogoImg?.getAttribute("src") || "/images/dotlogics-logo.svg";
const darkLogoSrc = darkLogoImg?.getAttribute("src") || "/images/black-dotlogics.svg";
const btn = document.querySelector(".btn-contact");
const header = document.querySelector(".header-container");
const isWhiteBgPage = Boolean(document.querySelector(".white-bg-page"));

let isMenuOpen = false;
let isAnimating = false;

function isMobileViewport() {
    return window.matchMedia("(max-width: 768px)").matches;
}

function setScrollLock(locked) {
    if (locked) {
        document.body.classList.add("no-scroll");
        if (typeof lenis !== "undefined" && lenis && typeof lenis.stop === "function") {
            lenis.stop();
        }
    } else {
        document.body.classList.remove("no-scroll");
        if (typeof lenis !== "undefined" && lenis && typeof lenis.start === "function") {
            lenis.start();
        }
    }
}

function updateStyles({ darkTheme = false, headerBg = "transparent" } = {}) {
    if (btn) {
        if (darkTheme) {
            btn.classList.add("dark-theme");
        } else {
            btn.classList.remove("dark-theme");
        }
    }

    if (burger) {
        if (darkTheme) {
            burger.classList.add("dark-theme");
        } else {
            burger.classList.remove("dark-theme");
        }
    }

    if (logoImg) {
        logoImg.src = darkTheme ? darkLogoSrc : lightLogoSrc;
    }

    gsap.set(header, { backgroundColor: headerBg });
}

if (burger && nav && header) {
    burger.addEventListener("click", () => {
        if (isAnimating) return;
        burger.classList.toggle("active");
        isMenuOpen = burger.classList.contains("active");
        isAnimating = true;

        const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            onComplete: () => {
                isAnimating = false;
            },
        });

        if (isMenuOpen) {
            nav.classList.add("open");
            nav.classList.remove("close");
            setScrollLock(isMobileViewport());
            tl.to(header, {
                backgroundColor: "#fff",
                duration: 0.2,
                onStart: () => {
                    updateStyles({ darkTheme: true, headerBg: "#fff" });
                },
            }).fromTo(
                nav,
                { top: "-120%", height: "0vh" },
                { top: "-15px", height: "calc(100vh + 20px)", duration: 0.3 },
                "<"
            );
        } else {
            nav.classList.remove("open");
            nav.classList.add("close");
            setScrollLock(false);
            const shouldBeDark = isWhiteBgPage || window.scrollY > 50;
            const bgColor = shouldBeDark ? "#fff" : "transparent";

            tl.to(nav, { top: "-120%", height: "0vh", duration: 0.4 }).to(
                header,
                {
                    backgroundColor: bgColor,
                    duration: 0.3,
                    onStart: () => {
                        updateStyles({ darkTheme: shouldBeDark, headerBg: bgColor });
                    },
                },
                ">"
            );
        }
    });
}

// ===== SCROLL TRIGGERS =====
function initScrollTriggers() {
    if (!header) return;

    if (isWhiteBgPage) {
        updateStyles({ darkTheme: true, headerBg: "transparent" });
        header.classList.add("scrolled");
    }

    if (window.innerWidth < 993) {
        ScrollTrigger.create({
            start: 50,
            onEnter: () => {
                if (!isMenuOpen && !isAnimating) {
                    updateStyles({ darkTheme: true, headerBg: "#fff" });
                    header.classList.add("scrolled");
                }
            },
            onLeaveBack: () => {
                if (!isMenuOpen && !isAnimating) {
                    updateStyles({ darkTheme: isWhiteBgPage, headerBg: "transparent" });
                    header.classList.toggle("scrolled", isWhiteBgPage);
                }
            },
        });

        gsap.to(header, { top: "0px", duration: 0.3 });
    } else {
        gsap.to(header, { top: "25px", duration: 0.3 });

        const glossyBg = document.querySelector(".glossy-bg");
        if (glossyBg) {
            ScrollTrigger.create({
                start: 50,
                onEnter: () => {
                    if (!isMenuOpen && !isAnimating) {
                        gsap.to(".glossy-bg", {
                            backdropFilter: "blur(0px)",
                            background: "white",
                            width: "100%",
                            height: "100%",
                            borderRadius: "0px",
                            duration: 0.3,
                            top: "0px",
                            marginTop: "0px",
                        });
                        updateStyles({ darkTheme: true, headerBg: "transparent" });
                        gsap.to(header, { top: "0px", duration: 0.3 });
                        header.classList.add("scrolled");
                    }
                },
                onLeaveBack: () => {
                    if (!isMenuOpen && !isAnimating) {
                        gsap.to(".glossy-bg", {
                            backdropFilter: "blur(15px)",
                            background: "rgba(255, 255, 255, 0.15)",
                            borderRadius: "14px",
                            width: "1280px",
                            height: "74px",
                            duration: 0.3,
                            top: "11px",
                        });
                        updateStyles({ darkTheme: isWhiteBgPage, headerBg: "transparent" });
                        gsap.to(header, { top: "25px", duration: 0.3 });
                        header.classList.toggle("scrolled", isWhiteBgPage);
                    }
                },
            });
        }
    }
}

window.addEventListener("resize", () => {
    if (isMenuOpen) {
        setScrollLock(isMobileViewport());
    }
    initScrollTriggers();
    ScrollTrigger.refresh();
});

document.addEventListener("DOMContentLoaded", () => {
    initScrollTriggers();
});

// ===== RECOGNITION SECTION BACKGROUND =====
document.addEventListener("DOMContentLoaded", () => {
    const clipContainer = document.querySelector(".clip-container2");
    if (!clipContainer) return;

    const sources = [
        { media: "(max-width: 600px)", src: "images/recognize-mobile.webp" },
        { media: "(min-width: 601px) and (max-width: 991px)", src: "images/recognize-tablet.webp" },
        { media: "(min-width: 992px) and (max-width: 1024px)", src: "images/recognize-xl.webp" },
        { media: "(min-width: 1025px)", src: "images/value.webp" },
    ];

    function updateBackground() {
        for (let i = 0; i < sources.length; i++) {
            if (window.matchMedia(sources[i].media).matches) {
                clipContainer.style.backgroundImage = `url("${sources[i].src}")`;
                break;
            }
        }
    }

    updateBackground();
    window.addEventListener("resize", updateBackground);
});

// ===== ABOUT TEXT ANIMATION =====
function init_about_text() {
    if (!document.querySelector(".about_text")) return;
    
    const text = new SplitType(".about_text", { types: "words, chars" });
    
    // Only animate if .creative exists
    if (document.querySelector(".creative")) {
        gsap.from(text.chars, {
            opacity: 0.1,
            stagger: 0.05,
            scrollTrigger: {
                trigger: ".creative",
                start: "top 30%",
                end: "bottom bottom",
                scrub: 1,
            },
        });
    }
}

init_about_text();
window.addEventListener("load", (event) => {
    init_about_text();
});

// ===== LENIS RAF LOOP =====
function raf(time) {
    if (typeof lenis !== "undefined" && lenis) {
        lenis.raf(time);
    }
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ===== STATEMENT SPLIT TEXT AND SCROLL ANIMATIONS =====
document.addEventListener("DOMContentLoaded", function() {
    const statement = document.getElementById("statement");
    if (!statement) return;

    const split2 = new SplitType("#statement", { types: "chars" });
    gsap.set(split2.chars, { display: "inline", position: "relative" });
    statement.style.display = "block";

    if (window.innerWidth > 992) {
        if (document.querySelector(".clip-container2")) {
            gsap.fromTo(
                ".clip-container2",
                { y: "-40%" },
                {
                    scrollTrigger: {
                        trigger: ".clip-container2",
                        start: "top 70%",
                        end: "28% top",
                        scrub: true,
                    },
                    y: "0%",
                }
            );
        }

        if (document.querySelector(".recognition-sec")) {
            gsap.timeline({
                scrollTrigger: {
                    trigger: ".recognition-sec",
                    start: "top 70",
                    end: "+=130% bottom",
                    scrub: true,
                    pin: true,
                    markers: false,
                },
            });
        }

        if (document.querySelector(".split-text-animate")) {
            gsap.fromTo(
                ".split-text-animate",
                { yPercent: 80 },
                {
                    scrollTrigger: {
                        trigger: ".split-text-animate",
                        start: "top 110%",
                        end: "bottom 80%",
                        scrub: true,
                    },
                    yPercent: -50,
                    ease: "none",
                }
            );
        }
    }

    if (document.querySelector(".split-text-animate")) {
        gsap.fromTo(
            split2.chars,
            { opacity: 0.2 },
            {
                scrollTrigger: {
                    trigger: ".split-text-animate",
                    start: () => (window.innerWidth < 992 ? "top 80%" : "top 88%"),
                    end: () => (window.innerWidth < 992 ? "center center" : "center 80%"),
                    scrub: true,
                },
                opacity: 1,
                stagger: 0.9,
                ease: "none",
            }
        );
    }
});

// ===== BRAND CARDS CLICK HANDLING =====
document.addEventListener("DOMContentLoaded", function() {
    const brandCards = document.querySelectorAll(".brand-card");
    brandCards.forEach(card => {
        card.style.cursor = "pointer";
        card.addEventListener("click", function(e) {
            if (window.getSelection().toString()) return;

            const logoImg = this.querySelector(".card-logo img");
            if (!logoImg) return;

            const logoSrc = logoImg.getAttribute("src");
            let caseStudyUrl = "";

            if (logoSrc.includes("mcdonald")) {
                caseStudyUrl = "/case-studies/mcdonalds.php";
            } else if (logoSrc.includes("clear-logo")) {
                caseStudyUrl = "/case-studies/unilever.php";
            }

            if (caseStudyUrl) {
                window.location.href = caseStudyUrl;
            }
        });
    });
});

// ===== LIST LINKS CLICK HANDLING =====
document.addEventListener("DOMContentLoaded", function() {
    const listItems = document.querySelectorAll(".list-links li");
    listItems.forEach(item => {
        item.style.cursor = "pointer";
        item.addEventListener("click", function(e) {
            if (window.getSelection().toString()) return;
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;

            const link = this.querySelector("a");
            if (link && e.target.tagName !== "A" && !e.target.closest("a")) {
                e.preventDefault();
                window.location.href = link.href;
            }
        });

        item.addEventListener("auxclick", function(e) {
            if (e.button === 1) {
                e.stopPropagation();
            }
        });
    });
});

// ===== GREAT MINDS CARDS CLICK HANDLING =====
document.addEventListener("DOMContentLoaded", function() {
    const gmCards = document.querySelectorAll(".gm-card");
    gmCards.forEach(card => {
        card.addEventListener("click", function(e) {
            if (window.getSelection().toString()) return;

            const link = this.querySelector(".btn-arrow");
            if (link && link.href) {
                window.location.href = link.href;
            }
        });
    });
});
