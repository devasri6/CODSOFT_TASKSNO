
// Welcome message
const exploreButton = document.querySelector(".btn");

exploreButton.addEventListener("click", function() {
    alert("Welcome to FoodieHub! Explore our delicious menu.");
});

// Food card interaction
const foodCards = document.querySelectorAll(".food-card");

foodCards.forEach(function(card) {
    card.addEventListener("click", function() {
        const foodName = card.querySelector("h3").textContent;

        alert("You selected " + foodName + "!");
    });
});
