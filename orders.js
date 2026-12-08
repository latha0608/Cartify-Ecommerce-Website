// CARTIFY - ORDER HISTORY

const ordersContainer = document.getElementById("ordersContainer");
const emptyOrders = document.getElementById("emptyOrders");

const orders = JSON.parse(
    localStorage.getItem("cartify_orders")
) || [];

function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}

function displayOrders() {

    if (orders.length === 0) {
        emptyOrders.style.display = "block";
        ordersContainer.innerHTML = "";
        return;
    }

    emptyOrders.style.display = "none";

    // Latest orders first
    const sortedOrders = [...orders].reverse();

    ordersContainer.innerHTML = sortedOrders.map(order => {

        const orderProducts = order.items.map(item => `
            <div class="order-product">

                <div class="order-product-info">
                    <h3>${item.name}</h3>
                    <p>Quantity: ${item.quantity}</p>
                </div>

                <div class="order-product-price">
                    ${formatPrice(item.price * item.quantity)}
                </div>

            </div>
        `).join("");

        return `
            <div class="order-card">

                <div class="order-card-header">

                    <div>
                        <p>ORDER ID</p>
                        <strong>${order.orderId}</strong>
                    </div>

                    <div>
                        <p>ORDER DATE</p>
                        <strong>${order.orderDate}</strong>
                    </div>

                    <span class="order-status">
                        ${order.status}
                    </span>

                </div>

                <div class="order-card-body">

                    ${orderProducts}

                    <div class="order-card-footer">
                        <p>Total Amount</p>
                        <strong>${formatPrice(order.total)}</strong>
                    </div>

                </div>

            </div>
        `;

    }).join("");
}

displayOrders();
