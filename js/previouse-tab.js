
document.querySelectorAll(".history-tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll(".history-tab").forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

    });

});
