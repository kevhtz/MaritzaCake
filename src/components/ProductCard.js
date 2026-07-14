const phoneNumber = "6281234567890"; // Replace with your WhatsApp number

export default function ProductCard(product) {
    return `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-content">

                <div class="rating">
                    ⭐⭐⭐⭐⭐ ${product.rating}
                </div>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="price">
                    ${product.price}
                </div>

                <a
                    href="https://wa.me/${phoneNumber}?text=Hi%20Maritza%20Cake!%20I'd%20like%20to%20order%20a%20${encodeURIComponent(product.name)}."
                    target="_blank"
                    class="card-btn"
                >
                    Order via WhatsApp
                </a>

            </div>

        </div>
    `;
}