document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".faq-item");

    items.forEach(item => {
        const head = item.querySelector(".faq-item__head");
        const body = item.querySelector(".faq-item__body");

        head.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            items.forEach(i => {
                i.classList.remove("active");
                i.querySelector(".faq-item__body").style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add("active");
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });
});


// ---------------------------
document.addEventListener("DOMContentLoaded", () => {
    const cookie = document.getElementById("cookie");
    const accept = document.getElementById("cookieAccept");
    const decline = document.getElementById("cookieDecline");

    if (localStorage.getItem("cookieConsent")) {
        cookie.classList.add("hidden");
    }

    accept.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "accepted");
        cookie.classList.add("hidden");
    });

    decline.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "declined");
        cookie.classList.add("hidden");
    });
});


// ----------------------------
document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector(".site-header__burger");
    const menu = document.querySelector(".mobile-menu");
    const panel = document.querySelector(".mobile-menu__panel");
    const body = document.body;
    const links = document.querySelectorAll(".mobile-menu__nav a");

    const openMenu = () => {
        menu.classList.add("active");
        body.classList.add("menu-lock");
    };

    const closeMenu = () => {
        menu.classList.remove("active");
        body.classList.remove("menu-lock");
    };

    burger.addEventListener("click", () => {
        menu.classList.contains("active") ? closeMenu() : openMenu();
    });

    links.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    menu.addEventListener("click", e => {
        if (!panel.contains(e.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeMenu();
        }
    });
});


// -----------------------
    const cards = document.querySelectorAll('.flow-card');

    const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.3 });

    cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
});

