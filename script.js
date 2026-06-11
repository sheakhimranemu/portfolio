/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {
            document.getElementById("loader").style.display = "none";
        }, 500);

    }, 1500);

});


/* =========================
   TYPING EFFECT
========================= */

const texts = [

    "an IT Support Specialist",
    "a Python Learner",
    "a Web Developer",
    "a Content Creator",
    "a Video Editor",
    "a Graphic Designer",
    "a Footwear R&D Professional"

];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (charIndex < texts[textIndex].length) {

        typingElement.innerHTML += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 90);

    }

    else {

        setTimeout(eraseEffect, 1800);

    }

}

function eraseEffect() {

    if (charIndex > 0) {

        typingElement.innerHTML =
            texts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    }

    else {

        textIndex++;

        if (textIndex >= texts.length) {
            textIndex = 0;
        }

        setTimeout(typeEffect, 400);

    }

}

document.addEventListener("DOMContentLoaded", () => {

    if (typingElement) {
        setTimeout(typeEffect, 500);
    }

});


/* =========================
   SKILL COUNTER
========================= */

const skillSection = document.querySelector("#skills");

let skillAnimated = false;

function animateSkills() {

    if (skillAnimated) return;

    const sectionTop =
        skillSection.getBoundingClientRect().top;

    const triggerPoint = window.innerHeight - 100;

    if (sectionTop < triggerPoint) {

        skillAnimated = true;

        const counters =
            document.querySelectorAll(".counter");

        const bars =
            document.querySelectorAll(".progress-bar");

        counters.forEach(counter => {

            const target =
                Number(counter.getAttribute("data-target"));

            let count = 0;

            const updateCounter = () => {

                if (count < target) {

                    count++;

                    counter.innerText = count + "%";

                    setTimeout(updateCounter, 15);

                }

            };

            updateCounter();

        });

        bars.forEach(bar => {

            bar.style.width =
                bar.getAttribute("data-width");

        });

    }

}


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(".card");

function revealOnScroll() {

    revealElements.forEach(element => {

        const top =
            element.getBoundingClientRect().top;

        const visible =
            window.innerHeight - 100;

        if (top < visible) {

            element.style.opacity = "1";
            element.style.transform =
                "translateY(0px)";

        }

    });

}


/* =========================
   INITIAL CARD STATE
========================= */

revealElements.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(40px)";

    card.style.transition =
        "all .8s ease";

});


/* =========================
   SCROLL EVENTS
========================= */

window.addEventListener("scroll", () => {

    animateSkills();

    revealOnScroll();

});


/* =========================
   FIRST LOAD
========================= */

animateSkills();

revealOnScroll();


/* =========================
   ACTIVE NAV LINK
========================= */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================
   HEADER SHADOW
========================= */

const header =
    document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.15)";

    }

    else {

        header.style.boxShadow =
            "none";

    }

});


/* =========================
   YEAR AUTO UPDATE
========================= */

const footer =
    document.querySelector("footer");

if (footer) {

    const year =
        new Date().getFullYear();

    footer.innerHTML =
        footer.innerHTML.replace("2026", year);

}