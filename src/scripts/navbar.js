export function navbarScroll() {

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector("#menuToggle");
    const mobileMenu = document.querySelector("#mobileMenu");

    // ==========================
    // Shrink Navbar On Scroll
    // ==========================

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

    // ==========================
    // Mobile Menu Toggle
    // ==========================

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");

            menuToggle.textContent =
                mobileMenu.classList.contains("active")
                    ? "✕"
                    : "☰";

        });

        // Close menu after clicking a link

        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("active");

                menuToggle.textContent = "☰";

            });

        });

    }

}