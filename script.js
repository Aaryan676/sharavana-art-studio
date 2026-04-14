const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const revealItems = document.querySelectorAll(".reveal");
const buyButtons = document.querySelectorAll(".btn-buy");
const toast = document.getElementById("toast");
const cartStatus = document.getElementById("cartStatus");
const contactForm = document.querySelector(".contact-form");

let cartCount = 0;
let toastTimer;

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        });
    });
}

const revealOnScroll = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealOnScroll.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.16,
        rootMargin: "0px 0px -40px 0px"
    }
);

revealItems.forEach((item) => revealOnScroll.observe(item));

function showToast(message) {
    if (!toast) {
        return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

buyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const artworkName = button.dataset.artwork || "Artwork";
        cartCount += 1;

        if (cartStatus) {
            cartStatus.textContent = `Cart: ${cartCount} item${cartCount > 1 ? "s" : ""}`;
        }

        showToast(`${artworkName} added to cart successfully.`);
    });
});

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        showToast("Thank you for reaching out. Sharavana Art Studio will contact you soon.");
        contactForm.reset();
    });
}
