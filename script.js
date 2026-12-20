/**
 * ASHDHARMIK A — PORTFOLIO v6 CONTROLLER
 * Lightweight scroll-spy, theme switcher, mobile drawer, IST clock, and email copy.
 */

(function () {
    "use strict";

    // 1. Live IST Clock & Year
    function initClock() {
        const clock = document.getElementById("ist-clock");
        const year = document.getElementById("year");
        if (year) year.textContent = new Date().getFullYear();
        if (!clock) return;

        const tick = () => {
            const time = new Date().toLocaleTimeString("en-GB", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            });
            clock.textContent = time + " IST";
        };
        tick();
        setInterval(tick, 15000);
    }

    // 2. Dark / Light Theme Toggle (Persists in localStorage)
    function initTheme() {
        const root = document.documentElement;
        const saved = localStorage.getItem("axdrmk_theme");
        if (saved === "light" || saved === "dark") {
            root.setAttribute("data-theme", saved);
        }

        const toggles = [
            document.getElementById("theme-toggle"),
            document.getElementById("theme-toggle-mobile")
        ].filter(Boolean);

        toggles.forEach((btn) => {
            btn.addEventListener("click", () => {
                const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
                root.setAttribute("data-theme", next);
                localStorage.setItem("axdrmk_theme", next);
            });
        });
    }

    // 3. Mobile Drawer
    function initMobileMenu() {
        const btn = document.getElementById("mobile-menu-btn");
        const drawer = document.getElementById("mobile-drawer");
        if (!btn || !drawer) return;

        btn.addEventListener("click", () => {
            const open = drawer.classList.toggle("is-open");
            btn.setAttribute("aria-expanded", String(open));
        });

        drawer.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                drawer.classList.remove("is-open");
                btn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 4. Scroll Reveal + Sidebar Active Scroll-Spy
    function initObservers() {
        const reveals = document.querySelectorAll(".reveal");
        const navLinks = document.querySelectorAll(".side-link");
        const sections = document.querySelectorAll("main section[id]");

        if (!("IntersectionObserver" in window)) {
            reveals.forEach((el) => el.classList.add("is-visible"));
            return;
        }

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
        );
        reveals.forEach((el) => revealObserver.observe(el));

        const spyObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((link) => {
                        link.classList.toggle("is-active", link.dataset.section === id);
                    });
                });
            },
            { rootMargin: "-30% 0px -55% 0px" }
        );
        sections.forEach((sec) => spyObserver.observe(sec));
    }

    // 5. Copy Email
    function initCopyEmail() {
        const btn = document.getElementById("copy-email");
        if (!btn) return;

        btn.addEventListener("click", async () => {
            const email = btn.dataset.email;
            if (!email) return;
            try {
                await navigator.clipboard.writeText(email);
                btn.textContent = "Copied!";
                btn.classList.add("is-copied");
                setTimeout(() => {
                    btn.textContent = "Copy Address";
                    btn.classList.remove("is-copied");
                }, 1800);
            } catch {
                btn.textContent = email;
            }
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initClock();
        initTheme();
        initMobileMenu();
        initObservers();
        initCopyEmail();
    });
})();
