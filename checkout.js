// ==============================
// CARTIFY - CHECKOUT
// ==============================

let cart = JSON.parse(
    localStorage.getItem("cartify_cart")
) || [];

const checkoutForm = document.getElementById("checkoutForm");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutEmpty = document.getElementById("checkoutEmpty");


// Format Price
function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}


// Calculate Subtotal
function calculateSubtotal() {

    return cart.reduce((total, item) => {

        const product = products.find(
            p => p.id === item.id
        );

        return total + (
            product ? product.price * item.quantity : 0
        );

    }, 0);
}


// Calculate Shipping
function calculateShipping(subtotal) {

    if (subtotal === 0 || subtotal >= 999) {
        return 0;
    }

    return 99;
}


// Display Checkout Items
function displayCheckout() {

    if (cart.length === 0) {

        checkoutForm.style.display = "none";
        checkoutEmpty.style.display = "block";

        return;
    }

    checkoutForm.style.display = "grid";
    checkoutEmpty.style.display = "none";

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        const product = products.find(
            p => p.id === item.id
        );

        if (!product) return;

        checkoutItems.innerHTML += `

            <div class="checkout-product">

                <span>
                    ${product.name} × ${item.quantity}
                </span>

                <strong>
                    ${formatPrice(product.price * item.quantity)}
                </strong>

            </div>

        `;
    });

    updateCheckoutSummary();
}


// Update Summary
function updateCheckoutSummary() {

    const subtotal = calculateSubtotal();

    const shipping = calculateShipping(subtotal);

    const total = subtotal + shipping;

    document.getElementById("checkoutSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("checkoutShipping").textContent =
        shipping === 0 ? "FREE" : formatPrice(shipping);

    document.getElementById("checkoutTotal").textContent =
        formatPrice(total);
}


// Place Order
checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customer = {

        name: document.getElementById("customerName").value.trim(),

        email: document.getElementById("customerEmail").value.trim(),

        phone: document.getElementById("customerPhone").value.trim(),

        address: document.getElementById("customerAddress").value.trim(),

        city: document.getElementById("customerCity").value.trim(),

        pincode: document.getElementById("customerPincode").value.trim()

    };

    const subtotal = calculateSubtotal();

    const shipping = calculateShipping(subtotal);

    const total = subtotal + shipping;

    const order = {

        orderId: "CT" + Date.now(),

        customer: customer,

        items: cart.map(item => {

            const product = products.find(
                p => p.id === item.id
            );

            return {
                id: item.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };

        }),

        subtotal: subtotal,

        shipping: shipping,

        total: total,

        orderDate: new Date().toLocaleDateString("en-IN"),

        status: "Confirmed"

    };


    // Save Order
    let orders = JSON.parse(
        localStorage.getItem("cartify_orders")
    ) || [];

    orders.push(order);

    localStorage.setItem(
        "cartify_orders",
        JSON.stringify(orders)
    );


    // Clear Cart
    localStorage.removeItem("cartify_cart");

    // Save Latest Order
    localStorage.setItem(
        "cartify_latest_order",
        JSON.stringify(order)
    );


    // Navigate to Confirmation
    window.location.href = "confirmation.html";

});


// Update Cart Count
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
displayCheckout();

updateCartCount();