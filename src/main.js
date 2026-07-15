import "./styles/style.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductsSection from "./components/ProductsSection";

import { playIntroAnimation } from "./animations/intro";

document.querySelector("#app").innerHTML = `
    ${Navbar()}
    ${HeroSection()}
    ${ProductsSection()}
`;

playIntroAnimation();