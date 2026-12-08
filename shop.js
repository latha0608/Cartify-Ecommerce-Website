// ==============================
// CARTIFY - SHOP PAGE
// ==============================

const shopProducts = document.getElementById("shopProducts");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const productCount = document.getElementById("productCount");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "All";
let searchText = "";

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
// DISPLAY PRODUCTS
// ==============================

function displayProducts() {

    if (!shopProducts) return;

    shopProducts.innerHTML = "";

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;

    });

    productCount.textContent =
        `${filteredProducts.length} products available`;

    emptyMessage.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(product => {

        const isWishlisted = wishlist.includes(product.id);

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                </a>

                <span class="product-badge">
                    ${product.badge}
                </span>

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

        shopProducts.appendChild(card);

    });

}


// ==============================
// CATEGORY FILTER
// ==============================

categoryFilters.addEventListener("click", function(event) {

    const button = event.target.closest(".category-filter");

    if (!button) return;

    document.querySelectorAll(".category-filter").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    displayProducts();

});


// ==============================
// SEARCH
// ==============================

searchInput.addEventListener("input", function() {

    searchText = this.value.toLowerCase().trim();

    displayProducts();

});


// ==============================
// URL CATEGORY
// ==============================

const params = new URLSearchParams(window.location.search);

const requestedCategory = params.get("category");

if (requestedCategory) {

    const categoryButton = document.querySelector(
        `.category-filter[data-category="${requestedCategory}"]`
    );

    if (categoryButton) {

        selectedCategory = requestedCategory;

        document.querySelectorAll(".category-filter").forEach(btn => {
            btn.classList.remove("active");
        });

        categoryButton.classList.add("active");

    }

}


// ==============================
// ADD TO CART
// ==============================

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    localStorage.setItem("cartify_cart", JSON.stringify(cart));

    updateCartCount();

    alert(`${product.name} added to your bag!`);

}


// ==============================
// CART COUNT
// ==============================

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = count;
    }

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

    displayProducts();

}


// ==============================
// INITIALIZE
// ==============================

displayProducts();

updateCartCount();