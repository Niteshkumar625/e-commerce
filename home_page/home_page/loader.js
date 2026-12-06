/* =====================================================
   AADI SHOP LOADER
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const progressBar =
        document.getElementById("progressBar");

    const loadingScreen =
        document.getElementById("loadingScreen");


    let progress = 0;


    /* ================= PROGRESS ================= */

    const loadingInterval =
        setInterval(function () {

            progress += 1;


            if (progressBar) {

                progressBar.style.width =
                    progress + "%";

            }


            /* ================= COMPLETE ================= */

            if (progress >= 100) {

                clearInterval(loadingInterval);


                setTimeout(function () {

                    /* Hide Loader */

                    loadingScreen.classList.add("hide");


                    /* ================= HOME PAGE ================= */

                    window.location.href =
                        "Home.html";


                }, 300);

            }

        }, 25);

});