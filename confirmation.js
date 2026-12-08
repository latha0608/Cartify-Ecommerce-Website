// CARTIFY - ORDER CONFIRMATION

const order = JSON.parse(
    localStorage.getItem("cartify_latest_order")
);


// Format Price
function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}


// Display Order
function displayConfirmation() {

    if (!order) {

        document.querySelector(".confirmation-card").innerHTML = `
            <h1>No Recent Order Found</h1>
            <p>Please place an order first.</p>
            <a href="shop.html" class="checkout-btn">
                CONTINUE SHOPPING
            </a>
        `;

        return;
    }

    document.getElementById("orderId").textContent =
        order.orderId;

    document.getElementById("orderDate").textContent =
        order.orderDate;

    document.getElementById("orderStatus").textContent =
        order.status;

    document.getElementById("orderTotal").textContent =
        formatPrice(order.total);
}


// Initialize
displayConfirmation();