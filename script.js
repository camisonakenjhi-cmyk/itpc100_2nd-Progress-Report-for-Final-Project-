const exploreBtn = document.getElementById("exploreBtn");

/* BUTTON SCROLL */
exploreBtn.addEventListener("click", () => {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});

/* SELECT ALL CARDS */
const cards = document.querySelectorAll(
    ".card, .hobby-card, .about-card, .contact-card"
);

/* INITIAL HIDDEN STYLE */
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.8s ease";
});

/* SCROLL ANIMATION */
window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});

/* RUN ANIMATION ON PAGE LOAD */
window.dispatchEvent(new Event("scroll"));