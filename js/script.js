/*
   PARALLAX EFFECT (Option A: scroll event + CSS changes)

   How it works:
   When the page scrolls, JavaScript reads how far the user has scrolled
   and moves two images at a different speed than the rest of the page.
   Because they move slower (or in the opposite direction) than the
   content around them, they look like they are on a separate layer
   further back, which creates a feeling of depth.
*/


/* ---------- 1. SELECT THE ELEMENTS ---------- */

// the white frame holding the hero banner image at the top of the page
const heroBanner = document.querySelector(".hero-image-frame");

// the mascot image in the "Join the Branch" section
const mascot = document.querySelector(".join-home-mascot img");

// how strong each effect is (0.25 = moves at 25% of the scroll speed)
const heroSpeed = 0.25;
const mascotSpeed = 0.15;

// respect users who turned on "reduce motion" in their device settings
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- 2. THE FUNCTION THAT CHANGES THE CSS ---------- */

function updateParallax() {
    // how many pixels the page has been scrolled from the top
    const scrollAmount = window.scrollY;

    // HERO BANNER
    // property that changes: transform (vertical position, translateY)
    // The banner moves DOWN by 25% of the scroll distance. The page moves
    // up 100% while the banner only moves up 75%, so it scrolls slower
    // than the text beside it and looks like it is in the background.
    heroBanner.style.transform = "translateY(" + scrollAmount * heroSpeed + "px)";

    // MASCOT
    // property that changes: transform (vertical position, translateY)
    // getBoundingClientRect() tells us where the mascot is on the screen.
    // We compare the mascot's center to the center of the window:
    // below the center it is pushed down, above the center it is pulled up,
    // so it seems to float as it passes through the screen.
    const box = mascot.getBoundingClientRect();
    const distanceFromCenter = (box.top + box.height / 2) - window.innerHeight / 2;

    // limit the movement to 60px up or down so the mascot never
    // drifts into the text next to it
    let mascotMove = distanceFromCenter * mascotSpeed;
    mascotMove = Math.max(-60, Math.min(60, mascotMove));

    mascot.style.transform = "translateY(" + mascotMove + "px)";
}


/* ---------- 3. LISTEN FOR SCROLLING ---------- */

if (!reduceMotion) {
    // event used: "scroll" on the window, added with addEventListener()
    // Every time the user scrolls, updateParallax() runs again with the
    // new scroll position, so the images move smoothly with the page.
    window.addEventListener("scroll", updateParallax);

    // also update when the window changes size (positions change)
    window.addEventListener("resize", updateParallax);

    // run once when the page loads so everything starts in the right spot
    updateParallax();
}
