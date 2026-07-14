import "./styles/style.css";

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Products from "./components/products";

document.querySelector("#app").innerHTML = `
    ${Navbar()}
    ${Hero()}
    ${Products()}
`;