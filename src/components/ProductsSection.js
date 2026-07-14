import marbleCake from "../images/marble-cake.png";
import pudingLumut from "../images/puding-lumut.png";
import pudingRegal from "../images/puding-regal.png";

const phoneNumber = "6281295532245"; // <-- Replace with your WhatsApp number

export default function ProductsSection() {
    return `
<section id="products" class="products">

    <div class="section-title">

        <span>OUR SPECIALTIES</span>

        <h2>Freshly Made Every Day</h2>

        <p>
            Crafted with premium ingredients and traditional Indonesian recipes.
        </p>

    </div>

    <div class="product-grid">

        <div class="product-card">

            <img src="${marbleCake}" alt="Marble Cake">

            <div class="product-content">

                <div class="rating">
                    ⭐⭐⭐⭐⭐
                </div>

                <h3>Marble Cake</h3>

                <p>
                    Soft, buttery and beautifully marbled. A timeless classic perfect for every occasion.
                </p>

                <div class="price">
                    Rp95.000
                </div>

                <a
                    href="https://wa.me/${phoneNumber}?text=Hi%20Maritza%20Cake!%20I'd%20like%20to%20order%20a%20Marble%20Cake."
                    target="_blank"
                    class="card-btn"
                >
                    Order via WhatsApp
                </a>

            </div>

        </div>

        <div class="product-card">

            <img src="${pudingLumut}" alt="Puding Lumut">

            <div class="product-content">

                <div class="rating">
                    ⭐⭐⭐⭐⭐
                </div>

                <h3>Puding Lumut</h3>

                <p>
                    Refreshing pandan pudding with its signature moss-like texture and creamy finish.
                </p>

                <div class="price">
                    Rp75.000
                </div>

                <a
                    href="https://wa.me/${phoneNumber}?text=Hi%20Maritza%20Cake!%20I'd%20like%20to%20order%20a%20Puding%20Lumut."
                    target="_blank"
                    class="card-btn"
                >
                    Order via WhatsApp
                </a>

            </div>

        </div>

        <div class="product-card">

            <img src="${pudingRegal}" alt="Puding Regal">

            <div class="product-content">

                <div class="rating">
                    ⭐⭐⭐⭐⭐
                </div>

                <h3>Puding Regal</h3>

                <p>
                    Creamy milk pudding layered with crunchy Regal biscuits for a rich and nostalgic taste.
                </p>

                <div class="price">
                    Rp85.000
                </div>

                <a
                    href="https://wa.me/${phoneNumber}?text=Hi%20Maritza%20Cake!%20I'd%20like%20to%20order%20a%20Puding%20Regal."
                    target="_blank"
                    class="card-btn"
                >
                    Order via WhatsApp
                </a>

            </div>

        </div>

    </div>

</section>
`;
}