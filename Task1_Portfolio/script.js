// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("userName").value;

    const response = document.getElementById("formResponse");

    response.textContent =
        "Thank you, " + name + "! Your form was submitted successfully.";

    response.style.color = "#a78bfa";

    contactForm.reset();
});


// EXPLORE MY WORK BUTTON
const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
});
