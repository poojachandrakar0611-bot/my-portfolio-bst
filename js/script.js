console.log("Welcome to my portfolio!");

const footer = document.querySelector("footer p");

footer.textContent = "© " + new Date().getFullYear() + " My Portfolio";

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("You clicked: " + link.textContent);
    });
});