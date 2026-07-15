// ===============================
// Import Logo
// ===============================

import logo from "../assets/logo/logo.png";


// ===============================
// Navbar Component
// ===============================

export default function Navbar() {

    return `

<header class="header">

    <nav class="navbar">

        <!-- ==========================
             LOGO
             Replace logo.png if you
             ever redesign the logo.
        =========================== -->

        <a href="#" class="logo">

            <img
                src="${logo}"
                alt="Maritza Cake Logo"
            >

        </a>


        <!-- ==========================
             Navigation Links
             Add more pages here later.
        =========================== -->

        <ul class="nav-links">

            <li>
                <a href="#">Home</a>
            </li>

            <li>
                <a href="#products">Products</a>
            </li>

            <li>
                <a href="#">About</a>
            </li>

            <li>
                <a href="#">Contact</a>
            </li>

        </ul>


        <!-- ==========================
             Main CTA Button
             Replace with WhatsApp later.
        =========================== -->

        <a href="#" class="order-btn">

            Order Now

        </a>

    </nav>

</header>

`;

}