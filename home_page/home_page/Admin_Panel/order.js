/* ================= SEARCH ================= */

const searchInput = document.getElementById("search");
const rows = document.querySelectorAll("#orderTable tr");

searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display =
            text.includes(value) ? "" : "none";

    });

});


/* ================= STATUS FILTER ================= */

const statusFilter =
    document.getElementById("statusFilter");

statusFilter.addEventListener("change", function () {

    const selected =
        this.value.toLowerCase();

    rows.forEach(row => {

        const status =
            row.querySelector(".status");

        if (!status) return;

        const current =
            status.innerText
                .trim()
                .toLowerCase();

        if (
            selected === "all" ||
            current === selected
        ) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});


/* ================= VIEW ORDER ================= */

function viewOrder(orderId) {

    const modal =
        document.getElementById("orderModal");

    modal.classList.add("show");

}


/* ================= CLOSE ORDER ================= */

function closeOrder() {

    const modal =
        document.getElementById("orderModal");

    modal.classList.remove("show");

}


/* MODAL KE BAHAR CLICK */

document
    .getElementById("orderModal")
    .addEventListener("click", function (event) {

        if (event.target === this) {

            closeOrder();

        }

    });