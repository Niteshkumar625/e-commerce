


    /* SEARCH */

    function searchProduct() {

        let input =
            document.getElementById("searchInput")
            .value
            .toLowerCase();

        let products =
            document.querySelectorAll(".product");

        products.forEach(function(product) {

            let name =
                product.querySelector("h3")
                .innerText
                .toLowerCase();

            if (name.includes(input)) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    }


    /* SEARCH WHILE TYPING */

    document
        .getElementById("searchInput")
        .addEventListener("input", searchProduct);



    /* ADD TO CART */

    let cartButtons =
        document.querySelectorAll(".cart-btn");


    cartButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            button.innerText = "Added ✓";

            button.style.background = "#c89545";

        });

    });



    /* WISHLIST */

    let wishlistButtons =
        document.querySelectorAll(".wishlist");


    wishlistButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            let icon =
                button.querySelector("i");

            icon.classList.toggle("fa-regular");
            icon.classList.toggle("fa-solid");

        });

    });


    // =============================loader========================================

    