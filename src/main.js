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
import SectionDivider from "./components/SectionDivider";

// ==========================================
// Animations
// ==========================================

import { playIntroAnimation } from "./animations/intro";
import { navbarScroll } from "./scripts/navbar";

// ==========================================
// Render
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

navbarScroll();

window.addEventListener("load",()=>{

playIntroAnimation();

});

// ==========================================
// Progress Bar
// ==========================================

const progressBar=document.querySelector(".progress-bar");

window.addEventListener("scroll",()=>{

const scrollTop=window.scrollY;

const pageHeight=document.documentElement.scrollHeight-window.innerHeight;

progressBar.style.width=(scrollTop/pageHeight)*100+"%";

});