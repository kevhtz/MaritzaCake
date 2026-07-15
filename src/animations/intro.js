import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function playIntroAnimation() {

    // ==========================================
    // Hero
    // ==========================================

    gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out"
    });

    gsap.from(".hero-image", {
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // ==========================================
    // Products Title
    // ==========================================

    gsap.from(".section-title", {
        scrollTrigger: {
            trigger: ".section-title",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        duration: 0.8
    });

    // ==========================================
    // Product Cards
    // ==========================================

    gsap.from(".product-card", {
        scrollTrigger: {
            trigger: ".product-grid",
            start: "top 75%",
            toggleActions: "play none none none",
            once: true
        },
        y: 50,
        opacity: 0,
        stagger: 0.18,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all"
    });

}