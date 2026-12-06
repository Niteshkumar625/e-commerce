/* =================================================
   WISHLIST
================================================= */

const wishlistButtons =
    document.querySelectorAll(".wishlist");


wishlistButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const icon = button.querySelector("i");

        button.classList.toggle("active");

        if (button.classList.contains("active")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        }

    });

});


/* =================================================
   ADD TO CART
================================================= */

const cartButtons =
    document.querySelectorAll(".cart-btn");


cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productCard =
            button.closest(".product-card");

        const productName =
            productCard.querySelector("h3").innerText;

        alert(productName + " added to cart!");

    });

});