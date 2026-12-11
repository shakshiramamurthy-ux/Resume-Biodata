// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to My Pink Resume Website!");
});

// Highlight active navigation link
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});