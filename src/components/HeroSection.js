import heroImage from "../images/hero.png";

export default function Hero() {
    return `
<section class="hero">

<div class="hero-wrapper">

<div class="hero-content">

<p class="subtitle">
INDONESIAN ARTISAN BAKERY
</p>

<h1>
Every Slice<br>
Tells A Story
</h1>

<p class="description">
Handcrafted marble cakes, puding lumut, and puding regal inspired by Indonesian traditions.
</p>

<div class="hero-buttons">

<button class="primary-btn">
Explore Menu
</button>

<button class="secondary-btn">
Our Story
</button>

</div>

</div>

<div class="hero-image">

<img src="${heroImage}" alt="Maritza Cake">

<div class="image-glow"></div>

</div>

</div>

</section>
`;
}