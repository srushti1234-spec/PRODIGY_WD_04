
// Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Highlight the selected navigation link
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => {
            item.style.color = "white";
        });

        this.style.color = "#38bdf8";
    });
});

// Welcome message in browser console
console.log("Welcome to Srushti's Portfolio!");

// Show current year in footer
const footer = document.querySelector("footer p");

footer.textContent =
    `© ${new Date().getFullYear()} Srushti Jagade. All Rights Reserved.`;
