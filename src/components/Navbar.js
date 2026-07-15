// ==========================================
// Maritza Cake - Navbar v4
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

        <!-- Desktop Navigation -->

        <ul class="nav-links">

            <li><a href="#">Home</a></li>

            <li><a href="#products">Products</a></li>

            <li><a href="#about">About</a></li>

            <li><a href="#gallery">Gallery</a></li>

            <li><a href="#contact">Contact</a></li>

        </ul>

        <!-- Desktop CTA -->

        <a
            href="https://wa.me/6281295532245"
            target="_blank"
            class="order-btn"
        >

            🍰 Order Now

        </a>

        <!-- Mobile Hamburger -->

        <button
            class="menu-toggle"
            id="menuToggle"
            aria-label="Open Menu"
        >

            <span></span>

            <span></span>

            <span></span>

        </button>

    </nav>

    <!-- Mobile Menu -->

    <div
        class="mobile-menu"
        id="mobileMenu"
    >

        <a href="#">Home</a>

        <a href="#products">Products</a>

        <a href="#about">About</a>

        <a href="#gallery">Gallery</a>

        <a href="#contact">Contact</a>

        <a
            href="https://wa.me/6281295532245"
            target="_blank"
            class="mobile-order"
        >

            🍰 Order Now

        </a>

    </div>

</header>

`;

}