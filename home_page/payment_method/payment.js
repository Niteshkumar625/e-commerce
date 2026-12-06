const paymentOptions =
    document.querySelectorAll(
        'input[name="payment"]'
    );

const upiBox =
    document.getElementById("upiBox");

const cardBox =
    document.getElementById("cardBox");

const bankBox =
    document.getElementById("bankBox");

const codBox =
    document.getElementById("codBox");


/* ================= PAYMENT CHANGE ================= */

paymentOptions.forEach(option => {

    option.addEventListener("change", function () {

        upiBox.classList.add("hidden");
        cardBox.classList.add("hidden");
        bankBox.classList.add("hidden");
        codBox.classList.add("hidden");


        if (this.value === "upi") {

            upiBox.classList.remove("hidden");

        }

        else if (this.value === "card") {

            cardBox.classList.remove("hidden");

        }

        else if (this.value === "netbanking") {

            bankBox.classList.remove("hidden");

        }

        else if (this.value === "cod") {

            codBox.classList.remove("hidden");

        }

    });

});


/* ================= PLACE ORDER ================= */

const placeOrder =
    document.getElementById("placeOrder");

const successPopup =
    document.getElementById("successPopup");


placeOrder.addEventListener("click", function () {

    successPopup.classList.add("show");

});


/* ================= CLOSE POPUP ================= */

function closePopup() {

    successPopup.classList.remove("show");

}