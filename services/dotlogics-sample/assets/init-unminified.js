// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-in-out',
    offset: 0
});

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.5,
    smooth: true,
    direction: 'vertical',
    gestureDirection: 'vertical',
    smoothTouch: true,
});

// Reveal text animation with SplitText
window.addEventListener("load", () => {
    gsap.registerPlugin(SplitText);
    
    // Only run if element exists
    if (document.querySelector(".reveal-text")) {
        const splitParent = new SplitText(".reveal-text", {
            type: "lines",
            linesClass: "lineParent",
        });

        const splitChild = new SplitText(".reveal-text", {
            type: "lines",
            linesClass: "lineChild",
        });

        splitChild.lines.forEach((line) => {
            const wrapper = document.createElement("span");
            wrapper.classList.add("line-wrapper");
            line.parentNode.insertBefore(wrapper, line);
            wrapper.appendChild(line);
        });

        gsap.set(".reveal-text", { visibility: "visible" });

        const tl = gsap.timeline({ repeat: 0, repeatDelay: 0.5 });
        tl.fromTo(".lineChild", { yPercent: 100 }, {
            yPercent: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.2,
        });
    }
});

// Banner scroll animation with ScrollTrigger
window.addEventListener("load", () => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Only run if element exists
    if (document.querySelector(".main-banner")) {
        gsap.to(".main-banner", {
            scale: 0.9,
            borderRadius: "30px",
            transformOrigin: "center center",
            ease: "none",
            scrollTrigger: {
                trigger: ".main-banner",
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });
    }
});

// Testimonial video controls
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('testimonialVideo');
    const playBtn = document.getElementById('playVideoBtn');
    
    if (video && playBtn) {
        video.removeAttribute('controls');
        playBtn.style.display = 'flex';
        
        playBtn.addEventListener('click', function() {
            video.setAttribute('controls', 'controls');
            video.play();
            playBtn.style.display = 'none';
        });

        video.addEventListener('play', function() {
            playBtn.style.display = 'none';
        });

        video.addEventListener('pause', function() {
            if (!video.ended) {
                playBtn.style.display = 'flex';
            }
        });

        video.addEventListener('ended', function() {
            playBtn.style.display = 'flex';
            video.removeAttribute('controls');
            video.load();
        });
    }
});

// Home link navigation
const homeLink = document.getElementById('homeLink');
if (homeLink) {
    const hostname = window.location.hostname;
    if (hostname.includes('uiux.domain.com')) {
        homeLink.href = '/html/project/';
    } else {
        homeLink.href = '/';
    }
}
