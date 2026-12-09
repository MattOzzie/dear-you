
/* ==================================================
   DEAR, YOU — OUR LITTLE UNIVERSE
   COMPLETE SCRIPT
================================================== */


/* =========================
   ELEMENTS
========================= */

const planets = document.querySelectorAll(
    ".planet[data-planet]"
);

const planetInfo = document.getElementById("planet-info");
const planetName = document.getElementById("planet-name");
const planetSubtitle = document.getElementById("planet-subtitle");
const planetMessage = document.getElementById("planet-message");
const planetImage = document.getElementById("planet-image");
const closeInfo = document.getElementById("close-info");
const planetOverlay = document.getElementById("planet-overlay");
const main = document.querySelector("main");


/* =========================
   PLANET MESSAGES
========================= */

const planetMessages = {
    mercury: {
        title: "Where It Began",
        message: "Every beautiful story has a beginning, and somehow, mine led me to you. I never knew that someone could become such a meaningful part of my days. But here we are, and I'm glad our paths crossed."
    },

    venus: {
        title: "My Favorite Feeling",
        message: "I don't think you realize how much comfort your presence brings me. Even on the most ordinary days, talking to you can become my favorite part of them. It's not always about grand gestures or perfect moments. Sometimes, just knowing you're there is already enough to make everything feel a little better."
    },

    earth: {
        title: "My Little World",
        message: "Somehow, you've become a part of my everyday world. You're in the little things I want to share, the stories I can't wait to tell, and the moments I wish could last a little longer. Life feels a little more colorful with you in it."
    },

    mars: {
        title: "Through Every Distance",
        message: "I know not every day will be easy. There will be busy days, misunderstandings, and moments when things don't go as planned. But I hope we never forget that we're on the same side. I want us to keep learning, understanding, and choosing each other."
    },

    jupiter: {
        title: "My Greatest Wonder",
        message: "Out of all the incredible things this universe has to offer, meeting you is still one of my favorite wonders. I admire the little things that make you who you are, even the things you might not notice about yourself. I'm grateful I get to know you a little more every day."
    },

    saturn: {
        title: "Our Timeless Moments",
        message: "I hope we collect countless little memories together. The random conversations, the silly jokes, the quiet moments, and all the things that might seem ordinary to everyone else. I want to remember them because they happened with you."
    },

    uranus: {
        title: "Everything Ahead",
        message: "There's still so much we haven't experienced, so many places we haven't seen, and so many stories waiting to happen. I don't know exactly what the future holds, but I hope we get to discover some of it together, one little moment at a time."
    },

    neptune: {
        title: "Until The End",
        message: "If there's one thing I hope you never forget, it's that you are deeply appreciated. Thank you for being part of my life and letting me be part of yours. Wherever this universe takes us, I'll always be grateful that somewhere along the way, I found you."
    }
};


/* =========================
   PLANET PHOTOS
========================= */

const planetPhotos = {
    mercury: "mercury.jpg",
    venus: "venus.jpg",
    earth: "earth.jpg",
    mars: "mars.jpg",
    jupiter: "jupiter.jpg",
    saturn: "saturn.jpg",
    uranus: "uranus.jpg",
    neptune: "neptune.jpg"
};


/* =========================
   STATE
========================= */

let closeTimer = null;
let lastSelectedPlanet = null;
let imageRequestId = 0;


/* =========================
   OPEN POPUP
========================= */

function openPopup(name) {
    clearTimeout(closeTimer);

    const planet = planetMessages[name];

    if (!planet) return;

    planetName.textContent =
        name.charAt(0).toUpperCase() + name.slice(1);

    planetSubtitle.textContent = planet.title;
    planetMessage.textContent = planet.message;

    // Set the active planet before loading its image
    planetInfo.dataset.planet = name;

    // Prevent older image requests from replacing newer ones
    const currentRequest = ++imageRequestId;

    if (planetImage && planetPhotos[name]) {
        planetImage.style.opacity = "0";

        const newImage = new Image();

        newImage.onload = () => {
            // Ignore outdated image requests
            if (
                currentRequest !== imageRequestId ||
                planetInfo.dataset.planet !== name
            ) {
                return;
            }

            planetImage.src = newImage.src;
            planetImage.alt = `A special memory for ${name}`;
            planetImage.style.opacity = "1";
        };

        newImage.onerror = () => {
            if (currentRequest !== imageRequestId) return;

            console.error(
                "Failed to load planet image:",
                planetPhotos[name]
            );
        };

        newImage.src = planetPhotos[name];
    }

    planets.forEach((item) => {
        item.classList.remove("selected");
    });

    const selectedPlanet = document.querySelector(
        `.planet[data-planet="${name}"]`
    );

    if (selectedPlanet) {
        selectedPlanet.classList.add("selected");
        lastSelectedPlanet = selectedPlanet;
    }

    planetOverlay.style.display = "block";
    main.classList.add("popup-open");

    planetInfo.classList.remove("show");

    requestAnimationFrame(() => {
        planetInfo.classList.add("show");
    });
}


/* =========================
   CLOSE POPUP
========================= */

function closePopup() {
    // Cancel any image request still in progress
    imageRequestId++;

    planetInfo.classList.remove("show");
    main.classList.remove("popup-open");

    clearTimeout(closeTimer);

    closeTimer = setTimeout(() => {
        planetOverlay.style.display = "none";
    }, 350);

    planets.forEach((planet) => {
        planet.classList.remove("selected");
    });

    if (lastSelectedPlanet) {
        lastSelectedPlanet.focus({ preventScroll: true });
    }
}


/* =========================
   PLANET CLICK EVENTS
========================= */

planets.forEach((planet) => {
    planet.addEventListener("click", () => {
        const planetName = planet.dataset.planet;
        openPopup(planetName);
    });
});


/* =========================
   PLANET KEYBOARD EVENTS
========================= */

planets.forEach((planet) => {
    planet.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            planet.click();
        }
    });
});


/* =========================
   CLOSE BUTTON
========================= */

closeInfo.addEventListener("click", closePopup);


/* =========================
   OVERLAY CLICK
========================= */

planetOverlay.addEventListener("click", (event) => {
    if (event.target === planetOverlay) {
        closePopup();
    }
});


/* =========================
   ESCAPE KEY
========================= */

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        main.classList.contains("popup-open")
    ) {
        closePopup();
    }
});


/* ==================================================
   MAKE A WISH
================================================== */

const wishOpen = document.getElementById("wish-open");
const wishForm = document.getElementById("wish-form");
const wishMessage = document.getElementById("wish-message");
const wishSubmit = document.getElementById("wish-submit");
const wishStatus = document.getElementById("wish-status");

const wishEndpoint = "https://formspree.io/f/xzegzlwj";


/* =========================
   OPEN WISH FORM
========================= */

wishOpen.addEventListener("click", () => {
    wishForm.hidden = false;
    wishOpen.hidden = true;
    wishMessage.focus();
});


/* =========================
   SUBMIT WISH
========================= */

wishForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const wish = wishMessage.value.trim();

    if (!wish) {
        wishStatus.textContent = "Write your wish first.";
        return;
    }

    wishSubmit.disabled = true;
    wishSubmit.textContent = "Sending...";
    wishStatus.textContent =
        "Sending your wish to the universe...";

    try {
        const response = await fetch(wishEndpoint, {
            method: "POST",
            body: new FormData(wishForm),
            headers: {
                Accept: "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Wish submission failed.");
        }

        wishForm.hidden = true;

        wishStatus.textContent =
            "Your wish is now among the stars. Thank you for sharing it with me. ♡";

    } catch (error) {
        wishStatus.textContent =
            "Something went wrong. Please try again.";

        wishSubmit.disabled = false;
        wishSubmit.textContent = "Send My Wish";
    }
});


/* =========================
   MATCH OUR UNIVERSE
========================= */

(() => {
    const board = document.getElementById("match-board");

    const cards = Array.from(
        document.querySelectorAll(".match-card")
    );

    const matchCount = document.getElementById("match-count");
    const matchHint = document.getElementById("match-hint");
    const matchComplete = document.getElementById("match-complete");
    const matchRestart = document.getElementById("match-restart");

    if (
        !board ||
        cards.length === 0 ||
        !matchCount ||
        !matchHint ||
        !matchComplete ||
        !matchRestart
    ) return;

    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let pairsFound = 0;
    let mismatchTimer = null;


    // Shuffle cards
    function shuffleCards() {
        const shuffled = [...cards];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const randomIndex = Math.floor(
                Math.random() * (i + 1)
            );

            [shuffled[i], shuffled[randomIndex]] =
                [shuffled[randomIndex], shuffled[i]];
        }

        shuffled.forEach(card => board.appendChild(card));
    }


    // Flip card
    function flipCard(card) {
        if (
            lockBoard ||
            card.classList.contains("flipped") ||
            card.classList.contains("matched")
        ) return;

        card.classList.add("flipped");
        card.setAttribute("aria-label", "Revealed card");
        card.setAttribute("aria-pressed", "true");

        if (!firstCard) {
            firstCard = card;
            matchHint.textContent = "Find its matching pair...";
            return;
        }

        secondCard = card;
        checkMatch();
    }


    // Check matching cards
    function checkMatch() {
        const isMatch =
            firstCard.dataset.pair === secondCard.dataset.pair;

        if (isMatch) {
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            firstCard.setAttribute("aria-label", "Matched card");
            secondCard.setAttribute("aria-label", "Matched card");

            pairsFound++;
            matchCount.textContent = pairsFound;

            matchHint.textContent = "A perfect match! ✦";

            resetTurn();

            if (pairsFound === 6) {
                matchHint.textContent = "You did it, little explorer!";
                matchComplete.hidden = false;
                createStarBurst();
            }

        } else {
            lockBoard = true;
            matchHint.textContent = "Not quite! Try another pair.";

            mismatchTimer = setTimeout(() => {
                firstCard.classList.remove("flipped");
                secondCard.classList.remove("flipped");

                firstCard.setAttribute("aria-label", "Hidden card");
                secondCard.setAttribute("aria-label", "Hidden card");

                firstCard.setAttribute("aria-pressed", "false");
                secondCard.setAttribute("aria-pressed", "false");

                resetTurn();
            }, 850);
        }
    }


    // Reset turn
    function resetTurn() {
        firstCard = null;
        secondCard = null;
        lockBoard = false;
    }


    // Start or restart game
    function startGame() {
        clearTimeout(mismatchTimer);

        firstCard = null;
        secondCard = null;
        lockBoard = false;
        pairsFound = 0;

        matchCount.textContent = "0";
        matchHint.textContent = "Take your time, little explorer.";
        matchComplete.hidden = true;

        cards.forEach(card => {
            card.classList.remove("flipped", "matched");
            card.setAttribute("aria-label", "Hidden card");
            card.setAttribute("aria-pressed", "false");
        });

        shuffleCards();
    }


    // Card events
    cards.forEach(card => {
        card.addEventListener("click", () => {
            flipCard(card);
        });
    });


    // Restart button
    matchRestart.addEventListener("click", startGame);


    // Start first game
    startGame();

})();


/* =========================
   MATCH GAME SURPRISE
========================= */

const openSurprise = document.getElementById("open-surprise");
const surpriseLetter = document.getElementById("surprise-letter");

if (openSurprise && surpriseLetter) {
    openSurprise.addEventListener("click", () => {
        surpriseLetter.hidden = false;
        openSurprise.hidden = true;
    });
}


/* =========================
   REWARD STAR BURST
========================= */

function createStarBurst() {
    const symbols = ["✦", "✧", "⋆", "★"];
    const amount = 24;

    for (let i = 0; i < amount; i++) {
        const star = document.createElement("span");

        star.className = "match-burst";

        star.textContent = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        star.style.setProperty(
            "--start-x",
            `${45 + Math.random() * 10}vw`
        );

        star.style.setProperty(
            "--start-y",
            `${40 + Math.random() * 20}vh`
        );

        star.style.setProperty(
            "--move-x",
            `${(Math.random() - 0.5) * 500}px`
        );

        star.style.setProperty(
            "--move-y",
            `${(Math.random() - 0.5) * 500}px`
        );

        star.style.setProperty(
            "--star-size",
            `${12 + Math.random() * 16}px`
        );

        document.body.appendChild(star);

        star.addEventListener("animationend", () => {
            star.remove();
        });
    }
}


/* =========================
   BACKGROUND MUSIC
========================= */

const backgroundMusic = document.getElementById("background-music");

if (backgroundMusic) {

    async function startMusic() {
        try {
            await backgroundMusic.play();

            document.removeEventListener("click", startMusic);
            document.removeEventListener("touchstart", startMusic);
            document.removeEventListener("keydown", startMusic);

        } catch (error) {
            console.log("Music playback was blocked.");
        }
    }

    document.addEventListener("click", startMusic);
    document.addEventListener("touchstart", startMusic);
    document.addEventListener("keydown", startMusic);
}


/* =========================
   FORTUNE COOKIE
========================= */

const fortuneCookie = document.getElementById("fortune-cookie");
const fortunePaper = document.getElementById("fortune-paper");
const fortuneText = document.getElementById("fortune-text");
const fortuneHint = document.getElementById("fortune-hint");
const cookieSparkles = document.getElementById("cookie-sparkles");

const fortunes = [
    "You are someone's favorite notification. (Mine, obviously.)",
    "Today's prediction: You deserve extra kisses.",
    "The universe says you're ridiculously lovable.",
    "Warning: Someone is thinking about you right now.",
    "Your future looks bright. Probably because you're in it.",
    "Congratulations! You've unlocked another reason to smile.",
    "You are officially the cutest plot twist in someone's life.",
    "A reminder from the stars: You're doing better than you think.",
    "Your lucky number is 143. Go figure out what it means.",
    "The cookie says: Don't forget to drink water, silly."
];

let cookieOpened = false;

if (fortuneCookie && fortunePaper && fortuneText) {

    fortuneCookie.addEventListener("click", () => {

        if (cookieOpened) return;

        cookieOpened = true;
        fortuneCookie.disabled = true;

        const randomIndex = Math.floor(
            Math.random() * fortunes.length
        );

        fortuneText.textContent = fortunes[randomIndex];

        fortuneCookie.classList.add("cracked");

        cookieSparkles?.classList.add("active");

        fortuneHint.textContent =
            "Your little fortune has arrived!";

        setTimeout(() => {
            fortunePaper.classList.add("show");
        }, 450);

        setTimeout(() => {
            fortuneText.classList.add("visible");
        }, 950);

    });

}
