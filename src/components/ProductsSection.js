import marbleCake from "../images/marble-cake.png";
import pudingLumut from "../images/puding-lumut.png";
import pudingRegal from "../images/puding-regal.png";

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

<h3>Marble Cake</h3>

<p>Soft, buttery and beautifully marbled.</p>

<a href="#" class="card-btn">Order →</a>

</div>

<div class="product-card">

<img src="${pudingLumut}" alt="Puding Lumut">

<h3>Puding Lumut</h3>

<p>Refreshing pandan pudding with a unique moss texture.</p>

<a href="#" class="card-btn">Order →</a>

</div>

<div class="product-card">

<img src="${pudingRegal}" alt="Puding Regal">

<h3>Puding Regal</h3>

<p>Layers of creamy pudding with Regal biscuits.</p>

<a href="#" class="card-btn">Order →</a>

</div>

</div>

</section>
`;
}