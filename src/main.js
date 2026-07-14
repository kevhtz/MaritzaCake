import "./styles/style.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductsSection from "./components/ProductsSection";

document.querySelector("#app").innerHTML = `
    ${Navbar()}
    ${HeroSection()}
    ${ProductsSection()}
`;