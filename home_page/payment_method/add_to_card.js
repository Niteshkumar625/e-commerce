function increaseQty(button) {

    const quantity = button
        .parentElement
        .querySelector("span");

    let value = parseInt(quantity.innerText);

    quantity.innerText = value + 1;
}


function decreaseQty(button) {

    const quantity = button
        .parentElement
        .querySelector("span");

    let value = parseInt(quantity.innerText);

    if (value > 1) {
        quantity.innerText = value - 1;
    }
}


function removeProduct(button) {

    const card = button.closest(".cart-card");

    card.remove();

    updateCartCount();
}


function updateCartCount() {

    const products =
        document.querySelectorAll(".cart-card");

    document.getElementById("cartCount").innerText =
        products.length;
}


function goCheckout() {

    window.location.href = "checkout.html";

}