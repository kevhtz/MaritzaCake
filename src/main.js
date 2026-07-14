import "./styles/style.css";

import Lenis from "@studio-freight/lenis";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductsSection from "./components/ProductsSection";

import { playIntroAnimation } from "./animations/intro";

document.querySelector("#app").innerHTML = `
    ${Navbar()}
    ${HeroSection()}
    ${ProductsSection()}
`;

const lenis = new Lenis({
    duration: 0.8,
    easing: (t) => 1 - Math.pow(1 - t, 4),
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

playIntroAnimation();