// CARTIFY - SHOPPING CART

let cart = JSON.parse(localStorage.getItem("cartify_cart")) || [];

const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");


// Format Price
function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}


// Save Cart
function saveCart() {
    localStorage.setItem("cartify_cart", JSON.stringify(cart));
}


// Display Cart
function displayCart() {

    cartItems.innerHTML = "";

    const validCart = cart.filter(item =>
        products.some(product => product.id === item.id)
    );

    cart = validCart;
    saveCart();

    if (cart.length === 0) {
        emptyCart.style.display = "block";
        updateSummary();
        return;
    }

    emptyCart.style.display = "none";

    cart.forEach(item => {

        const product = products.find(
            p => p.id === item.id
        );

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p>${product.category}</p>

                    <span class="cart-item-price">
                        ${formatPrice(product.price)}
                    </span>

                    <div class="cart-quantity">

                        <button onclick="changeCartQuantity(${product.id}, -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeCartQuantity(${product.id}, 1)">+</button>

                    </div>

                    <button class="remove-item"
                        onclick="removeCartItem(${product.id})">
                        <i class="fa-regular fa-trash-can"></i>
                        Remove
                    </button>

                </div>

                <strong>
                    ${formatPrice(product.price * item.quantity)}
                </strong>

            </div>

        `;
    });

    updateSummary();
}


// Change Quantity
function changeCartQuantity(productId, change) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeCartItem(productId);
        return;
    }

    saveCart();
    displayCart();
}


// Remove Item
function removeCartItem(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();
    displayCart();
}


// Calculate Summary
function updateSummary() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cart.reduce((total, item) => {

        const product = products.find(
            p => p.id === item.id
        );

        return total + (product ? product.price * item.quantity : 0);

    }, 0);

    const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;

    const total = subtotal + shipping;

    document.getElementById("cartItemCount").textContent =
        `${totalItems} Items`;

    document.getElementById("cartSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("cartShipping").textContent =
        shipping === 0 ? "FREE" : formatPrice(shipping);

    document.getElementById("cartTotal").textContent =
        formatPrice(total);

    updateCartCount();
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
displayCart();