// ==============================
// CARTIFY - MAIN JAVASCRIPT
// ==============================

// DOM Elements
const featuredProducts = document.getElementById("featuredProducts");
const cartCount = document.getElementById("cartCount");
const newsletterForm = document.getElementById("newsletterForm");

// Local Storage
let cart = JSON.parse(localStorage.getItem("cartify_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("cartify_wishlist")) || [];


// ==============================
// PRICE FORMATTER
// ==============================

function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}


// ==============================
// DISPLAY FEATURED PRODUCTS
// ==============================

function displayFeaturedProducts() {

    if (!featuredProducts) return;

    featuredProducts.innerHTML = "";

    products.slice(0, 4).forEach(product => {

        const isWishlisted = wishlist.includes(product.id);

        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-image">

                <a href="pages/product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                </a>

                <span class="product-badge">${product.badge}</span>

                <button
                    class="wishlist-btn ${isWishlisted ? "selected" : ""}"
                    onclick="toggleWishlist(${product.id})"
                    aria-label="Toggle wishlist">
                    <i class="${isWishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${formatPrice(product.price)}</p>

                <button
                    class="add-to-cart"
                    onclick="addToCart(${product.id})">
                    ADD TO BAG
                </button>

            </div>
        `;

        featuredProducts.appendChild(productCard);

    });

}


// ==============================
// ADD TO CART
// ==============================

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart();

    alert(`${product.name} added to your bag!`);

}


// ==============================
// SAVE CART
// ==============================

function saveCart() {

    localStorage.setItem("cartify_cart", JSON.stringify(cart));

    updateCartCount();

}


// ==============================
// UPDATE CART COUNT
// ==============================

function updateCartCount() {

    if (!cartCount) return;

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

}


// ==============================
// CALCULATE CART TOTAL
// ==============================

function calculateCartTotal() {

    return cart.reduce((total, item) => {

        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return total;

        return total + product.price * item.quantity;

    }, 0);

}


// ==============================
// WISHLIST
// ==============================

function toggleWishlist(productId) {

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(id => id !== productId);

    } else {

        wishlist.push(productId);

    }

    localStorage.setItem(
        "cartify_wishlist",
        JSON.stringify(wishlist)
    );

    displayFeaturedProducts();

}


// ==============================
// NEWSLETTER
// ==============================

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you for subscribing to Cartify!");

        newsletterForm.reset();

    });

}


// ==============================
// INITIALIZE
// ==============================

displayFeaturedProducts();

updateCartCount();