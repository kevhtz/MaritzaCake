import heroImage from "../images/hero.png";

export default function HeroSection() {
    return `
<section class="hero">

<div class="hero-wrapper">

<div class="hero-content">

<span class="subtitle">
Indonesian Artisan Bakery
</span>

<h1>
Every Slice<br>
Tells A Story
</h1>

<p class="description">
Freshly handcrafted marble cakes, puding lumut and puding regal inspired by Indonesian traditions and made with love for every celebration.
</p>

<div class="hero-buttons">

<a href="#products" class="primary-btn">
Explore Menu
</a>

<a href="#" class="secondary-btn">
Our Story
</a>

</div>

</div>

<div class="hero-image">

<div class="image-glow"></div>

<img src="${heroImage}" alt="Maritza Cake">

</div>

</div>

</section>
`;
}