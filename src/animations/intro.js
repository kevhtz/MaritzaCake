import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function playIntroAnimation() {

    // ==========================================
    // Hero Entrance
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
    // Floating Hero
    // ==========================================

    gsap.to(".hero-image", {
        y: -12,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".image-glow", {
        scale: 1.08,
        opacity: 0.42,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".subtitle", {
        y: -6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".primary-btn", {
        y: -3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".secondary-btn", {
        y: -3,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // ==========================================
    // Section Titles
    // ==========================================

    gsap.utils.toArray(".section-title").forEach((title) => {

        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 80%"
            },
            y: 40,
            opacity: 0,
            duration: 0.8
        });

    });

    // ==========================================
    // Product Cards
    // ==========================================

    gsap.from(".product-card", {
        scrollTrigger: {
            trigger: ".product-grid",
            start: "top 75%",
            once: true
        },
        y: 60,
        opacity: 0,
        stagger: 0.18,
        duration: 0.8,
        ease: "power3.out"
    });

    // ==========================================
    // About Stats Fade
    // ==========================================

const stats = gsap.utils.toArray(".stat");

stats.forEach((stat) => {

    gsap.from(stat, {

        scrollTrigger: {
            trigger: stat,
            start: "top 85%",
            once: true
        },

        y: 40,
        opacity: 0,
        duration: .8,
        clearProps: "all",

        onComplete() {

            const counter = stat.querySelector(".counter");

            if (!counter) return;

            const target = parseFloat(counter.dataset.target);

            const obj = { value: 0 };

            gsap.to(obj, {

                value: target,

                duration: 2,

                ease: "power2.out",

                onUpdate() {

                    if (target === 4.9) {

                        counter.textContent = obj.value.toFixed(1) + "★";

                    }

                    else if (target === 100) {

                        counter.textContent = Math.floor(obj.value) + "%";

                    }

                    else {

                        counter.textContent = Math.floor(obj.value) + "+";

                    }

                }

            });

        }

    });

});

}