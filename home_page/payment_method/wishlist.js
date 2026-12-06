/* =========================
   REMOVE WISHLIST ITEM
========================= */

const removeButtons =
    document.querySelectorAll(".remove-btn");

const itemCount =
    document.getElementById("itemCount");

const summaryItems =
    document.getElementById("summaryItems");


function updateCount() {

    const cards =
        document.querySelectorAll(".wishlist-card");

    const count = cards.length;

    itemCount.textContent =
        count + (count === 1 ? " Item" : " Items");

    summaryItems.textContent = count;
}


removeButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card =
            this.closest(".wishlist-card");

        card.style.opacity = "0";
        card.style.transform = "translateX(30px)";

        setTimeout(() => {

            card.remove();

            updateCount();

        }, 300);

    });

});


/* =========================
   ADD TO CART
========================= */

const cartButtons =
    document.querySelectorAll(".cart-btn");


cartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const oldText = this.innerHTML;

        this.innerHTML =
            '<i class="fa-solid fa-check"></i> Added';

        this.style.background = "#35a853";

        this.style.color = "white";

        setTimeout(() => {

            this.innerHTML = oldText;

            this.style.background = "";
            this.style.color = "";

        }, 1500);

    });

});


/* =========================
   ADD ALL TO CART
========================= */

const allCart =
    document.querySelector(".all-cart");


allCart.addEventListener("click", function () {

    const cards =
        document.querySelectorAll(".wishlist-card");

    if (cards.length === 0) {

        alert("Your wishlist is empty!");

        return;
    }

    this.innerHTML =
        '<i class="fa-solid fa-check"></i> All Added to Cart';

    this.style.background = "#35a853";

    this.style.color = "white";

    setTimeout(() => {

        this.innerHTML =
            '<i class="fa-solid fa-cart-shopping"></i> Add All to Cart';

        this.style.background = "";
        this.style.color = "";

    }, 1800);

});


/* =========================
   VIEW DETAILS
========================= */

const detailButtons =
    document.querySelectorAll(".details-btn");


detailButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card =
            this.closest(".wishlist-card");

        const productName =
            card.querySelector(".product-info h2").textContent;

        alert(
            "Opening details for: " +
            productName.trim()
        );

    });

});