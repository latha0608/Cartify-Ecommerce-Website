// CARTIFY - WISHLIST

const wishlistProducts = document.getElementById("wishlistProducts");
const emptyWishlist = document.getElementById("emptyWishlist");

let wishlist = JSON.parse(
    localStorage.getItem("cartify_wishlist")
) || [];

let cart = JSON.parse(
    localStorage.getItem("cartify_cart")
) || [];


// Format Price
function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}


// Display Wishlist
function displayWishlist() {

    const savedProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    wishlistProducts.innerHTML = "";

    if (savedProducts.length === 0) {
        emptyWishlist.style.display = "block";
        return;
    }

    emptyWishlist.style.display = "none";

    savedProducts.forEach(product => {

        wishlistProducts.innerHTML += `

            <div class="product-card">

                <div class="product-image">

                    <img src="${product.image}" alt="${product.name}">

                    <button class="wishlist-btn selected"
                        onclick="removeWishlist(${product.id})">
                        <i class="fa-solid fa-heart"></i>
                    </button>

                    <span class="product-badge">${product.badge}</span>

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>${product.name}</h3>

                    <p class="product-price">
                        ${formatPrice(product.price)}
                    </p>

                    <button class="add-to-cart"
                        onclick="addWishlistToCart(${product.id})">
                        ADD TO BAG
                    </button>

                </div>

            </div>

        `;
    });

}


// Remove from Wishlist
function removeWishlist(productId) {

    wishlist = wishlist.filter(id => id !== productId);

    localStorage.setItem(
        "cartify_wishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();
}


// Add to Cart
function addWishlistToCart(productId) {

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    localStorage.setItem(
        "cartify_cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert("Product added to your bag!");
}


// Cart Count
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


// Initialize
displayWishlist();
updateCartCount();