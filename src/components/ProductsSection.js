import { products } from "../data/products";
import ProductCard from "./ProductCard";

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

        ${products.map(product => ProductCard(product)).join("")}

    </div>

</section>
`;

}