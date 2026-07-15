// ==========================================
// Styles
// ==========================================

import "./styles/style.css";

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

// ==========================================
// Animations
// ==========================================

import { playIntroAnimation } from "./animations/intro";
import { navbarScroll } from "./scripts/navbar";

// ==========================================
// Render Website
// ==========================================

document.querySelector("#app").innerHTML = `
    ${Navbar()}
    ${HeroSection()}
    ${ProductsSection()}
    ${AboutSection()}
    ${GallerySection()}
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