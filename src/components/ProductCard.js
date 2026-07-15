const phoneNumber = "6281295532245";

export default function ProductCard(product) {

    const badge =
        product.rating >= 4.9
            ? "🏆 Best Seller"
            : "✨ Fresh Today";

    return `

<div class="product-card">

    <div class="product-badge">

        ${badge}

    </div>

    <div class="shine"></div>

    <img
        src="${product.image}"
        alt="${product.name}"
    >

    <div class="product-content">

        <div class="rating">

            ⭐⭐⭐⭐⭐
            <span>${product.rating}</span>

        </div>

        <h3>

            ${product.name}

        </h3>

        <p>

            ${product.description}

        </p>

        <div class="price">

            ${product.price}

        </div>

        <a

            href="https://wa.me/${phoneNumber}?text=Hi%20Maritza%20Cake!%20I'd%20like%20to%20order%20a%20${encodeURIComponent(product.name)}."

            target="_blank"

            class="card-btn"

        >

            🍰 Order on WhatsApp →

        </a>

    </div>

</div>

`;

}