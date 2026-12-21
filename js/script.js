const heroBanner = document.querySelector(".hero-image-frame");
const mascot = document.querySelector(".join-home-mascot img");
const heroSpeed = 0.25;
const mascotSpeed = 0.15;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


function updateParallax() {
    const scrollAmount = window.scrollY;
    heroBanner.style.transform = "translateY(" + scrollAmount * heroSpeed + "px)";
    const box = mascot.getBoundingClientRect();
    const distanceFromCenter = (box.top + box.height / 2) - window.innerHeight / 2;
    let mascotMove = distanceFromCenter * mascotSpeed;
    mascotMove = Math.max(-60, Math.min(60, mascotMove));
    mascot.style.transform = "translateY(" + mascotMove + "px)";
}


if (!reduceMotion) {
    window.addEventListener("scroll", updateParallax);
    window.addEventListener("resize", updateParallax);
    updateParallax();
}
