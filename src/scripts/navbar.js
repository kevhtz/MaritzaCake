export function navbarScroll() {

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector("#menuToggle");
    const mobileMenu = document.querySelector("#mobileMenu");

    // ==========================================
    // Navbar Scroll
    // ==========================================

    window.addEventListener("scroll", () => {

        // Don't switch until the user is mostly past the hero
        if (window.scrollY > 220) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

    // ==========================================
    // Mobile Menu
    // ==========================================

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");

            menuToggle.classList.toggle("active");

        });

        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("active");

                menuToggle.classList.remove("active");

            });

        });

    }

}