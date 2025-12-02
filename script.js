         /*Smooth Scroll for Nav Links*/
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        if (this.hash !== "") {
            e.preventDefault();
            const target = document.querySelector(this.hash);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    });
});

          /* Back-to-Top Button */
const topBtn = document.createElement("button");
topBtn.id = "topBtn";
topBtn.innerHTML = "&#8679;"; // Up arrow
Object.assign(topBtn.style, {
    display: "none",
    position: "fixed",
    bottom: "32px",
    right: "32px",
    padding: "12px 16px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
    zIndex: 1000,
    fontSize: "20px",
});
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) topBtn.style.display = "block";
    else topBtn.style.display = "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

         /* Mobile Menu Toggle*/
const navLinks = document.querySelector(".nav-links");
const menuBtn = document.createElement("span");
menuBtn.id = "menuBtn";
menuBtn.innerHTML = "&#9776;"; // Hamburger icon
Object.assign(menuBtn.style, {
    cursor: "pointer",
    fontSize: "24px",
    display: "none",
});
document.querySelector("nav .container").appendChild(menuBtn);

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

function handleMenuButton() {
    if (window.innerWidth <= 768) menuBtn.style.display = "block";
    else {
        menuBtn.style.display = "none";
        navLinks.classList.remove("active");
    }
}
window.addEventListener("resize", handleMenuButton);
window.addEventListener("load", handleMenuButton);

               /*Car Card Hover Effect */
const carCards = document.querySelectorAll(".car-card");
carCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-5px)";
        card.style.boxShadow = "0 10px 15px rgba(0,0,0,0.2)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
        card.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
    });
});

          /*Contact Form Validation*/
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const name = contactForm.querySelector("input[type=text]");
        const email = contactForm.querySelector("input[type=email]");
        const message = contactForm.querySelector("textarea");

        if (!name.value || !email.value || !message.value) {
            alert("Please fill out all fields!");
            return;
        }

        if (!email.value.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Your message has been sent successfully!");
        contactForm.reset();
    });
}

          /*Fade-in Animation for Sections */
const fadeElements = document.querySelectorAll("header, section");
function fadeOnScroll() {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.style.transition = "opacity 1s ease-out, transform 1s ease-out";
            el.style.opacity = 1;
            el.style.transform = "translateY(0)";
        } else {
            el.style.opacity = 0;
            el.style.transform = "translateY(30px)";
        }
    });
}
window.addEventListener("scroll", fadeOnScroll);
window.addEventListener("load", fadeOnScroll);

