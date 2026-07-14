import gsap from "gsap";

export function playIntroAnimation() {

    gsap.from(".navbar", {
        y: -80,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.from(".subtitle", {
        x: -40,
        opacity: 0,
        duration: 0.6,
        delay: 0.3
    });

    gsap.from(".hero-content h1", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.5
    });

    gsap.from(".description", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.8
    });

    gsap.from(".hero-buttons > *", {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.5,
        delay: 1
    });

    gsap.from(".hero-image", {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        delay: 0.8
    });

}