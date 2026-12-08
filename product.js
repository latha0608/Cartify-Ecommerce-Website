// CARTIFY - PRODUCT DETAILS

const productDetails = document.getElementById("productDetails");

let cart = JSON.parse(localStorage.getItem("cartify_cart")) || [];

let wishlist = JSON.parse(localStorage.getItem("cartify_wishlist")) || [];

let quantity = 1;

// Get Product ID
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find(item => item.id === productId);

// Format Price
function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}

// Display Product
function displayProductDetails() {

    if (!product) {
        productDetails.innerHTML = "<h2>Product Not Found</h2>";
        return;
    }

    productDetails.innerHTML = `
        <div class="product-detail-layout">

            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="detail-info">

                <span class="eyebrow">${product.category}</span>

                <h1>${product.name}</h1>

                <p class="detail-price">
                    ${formatPrice(product.price)}
                </p>

                <p class="detail-description">
                    Discover premium quality and thoughtful
                    design with this carefully selected product.
                    A perfect addition to your everyday lifestyle.
                </p>

                <div class="quantity-control">
                    <button onclick="changeQuantity(-1)">−</button>
                    <span id="quantityValue">1</span>
                    <button onclick="changeQuantity(1)">+</button>
                </div>

                <button class="detail-add-btn" onclick="addToCart()">
                    ADD TO BAG
                </button>

                <button class="detail-wishlist-btn" onclick="toggleWishlist()">
                    ♡ Add to Wishlist
                </button>

            </div>
        </div>
    `;
}

// Change Quantity
function changeQuantity(change) {

    quantity += change;

    if (quantity < 1) quantity = 1;
    if (quantity > 10) quantity = 10;

    document.getElementById("quantityValue").textContent = quantity;
}

// Add to Cart
function addToCart() {

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            quantity: quantity
        });
    }

    localStorage.setItem("cartify_cart", JSON.stringify(cart));

    updateCartCount();

    alert("Product added to your bag!");
}

// Update Cart Count
function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = count;
    }
}

// Wishlist
function toggleWishlist() {

    if (wishlist.includes(product.id)) {

        wishlist = wishlist.filter(id => id !== product.id);

        alert("Removed from wishlist!");

    } else {

        wishlist.push(product.id);

        alert("Added to wishlist!");
    }

    localStorage.setItem("cartify_wishlist", JSON.stringify(wishlist));
}

// Initialize
displayProductDetails();
updateCartCount();