
// Select the navigation bar
const navbar = document.querySelector(".navbar");

// Detect when the user scrolls
window.addEventListener("scroll", function () {

    // Check how far the user has scrolled
    if (window.scrollY > 50) {

        // Change the navigation bar style
        navbar.classList.add("scrolled");

    } else {

        // Remove the changed style
        navbar.classList.remove("scrolled");

    }

});
