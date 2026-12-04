
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".hmb-button");
    const navigation = document.querySelector("header nav");
    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("hidden");
            const isExpanded = !navigation.classList.contains("hidden");
            menuButton.setAttribute("aria-expanded", isExpanded);
        });
    }
});
