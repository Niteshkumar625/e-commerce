// ================= NAVIGATION =================

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navItems.forEach(function (nav) {

            nav.classList.remove("active");

        });

        item.classList.add("active");

    });

});


// ================= NOTIFICATION =================

const notification = document.querySelector(".notification");

notification.addEventListener("click", function () {

    alert("You have 3 new notifications.");

});


// ================= ADD PRODUCT =================

const addProduct = document.getElementById("addProduct");

addProduct.addEventListener("click", function () {

    alert("Add New Product page can be connected here.");

});


// ================= SEARCH =================

const searchInput = document.getElementById("searchInput");

const productCards = document.querySelectorAll(".product-card");


searchInput.addEventListener("input", function () {

    const value = searchInput.value
        .toLowerCase()
        .trim();


    productCards.forEach(function (card) {

        const text = card.innerText.toLowerCase();


        if (text.includes(value)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});