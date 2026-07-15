// ==========================================
// Styles
// ==========================================

import "./styles/style.css";

// ==========================================
// Libraries
// ==========================================

import Lenis from "lenis";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// Components
// ==========================================

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductsSection from "./components/ProductsSection";
import AboutSection from "./components/AboutSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import SectionDivider from "./components/SectionDivider";

// ==========================================
// Animations
// ==========================================

import { playIntroAnimation } from "./animations/intro";
import { navbarScroll } from "./scripts/navbar";

// ==========================================
// Render Website
// ==========================================

document.querySelector("#app").innerHTML = `

<div class="progress-bar"></div>

${Navbar()}

${HeroSection()}

${SectionDivider()}

${ProductsSection()}

${SectionDivider()}

${AboutSection()}

${SectionDivider()}

${GallerySection()}

${SectionDivider()}

${ContactSection()}

${Footer()}

`;

// ==========================================
// Start Website
// ==========================================

navbarScroll();

window.addEventListener("load", () => {

    playIntroAnimation();

});

// ==========================================
// Lenis Smooth Scroll
// ==========================================

const lenis = new Lenis({

    duration: 1.05,

    smoothWheel: true,

    wheelMultiplier: 1,

    touchMultiplier: 1.2,

    easing: (t) => 1 - Math.pow(1 - t, 4)

});

// Sync Lenis with GSAP

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {

    lenis.raf(time * 1000);

});

gsap.ticker.lagSmoothing(0);

// ==========================================
// Scroll Progress Bar
// ==========================================

const progressBar = document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = (scrollTop / pageHeight) * 100;

    progressBar.style.width = progress + "%";

});