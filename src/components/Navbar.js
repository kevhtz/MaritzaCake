// ==========================================
// Maritza Cake - Premium Navbar
// Sprint 4
// ==========================================

import logo from "../assets/logo/logo.png";

export default function Navbar() {

    return `

<header class="header">

    <nav class="navbar">

        <!-- Logo -->

        <a href="#" class="logo">

            <img
                src="${logo}"
                alt="Maritza Cake Logo"
            >

        </a>


        <!-- Navigation -->

        <ul class="nav-links">

            <li>
                <a href="#">Home</a>
            </li>

            <li>
                <a href="#products">Products</a>
            </li>

            <li>
                <a href="#about">About</a>
            </li>

            <li>
                <a href="#contact">Contact</a>
            </li>

        </ul>


        <!-- CTA -->

        <a href="#" class="order-btn">

            🍰 Order Now

        </a>

    </nav>

</header>

`;

}