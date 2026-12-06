// const modal = document.getElementById("productModal");

// function openModal() {
//     modal.classList.add("show");
// }

// function closeModal() {
//     modal.classList.remove("show");
// }


// /* Modal ke bahar click */

// modal.addEventListener("click", function (e) {

//     if (e.target === modal) {
//         closeModal();
//     }

// });


/* ================= SEARCH ================= */

const searchInput = document.getElementById("search");
const rows = document.querySelectorAll("#productTable tr");

searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        if (text.includes(value)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});

