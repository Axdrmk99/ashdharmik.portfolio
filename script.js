/**
 * ASHDHARMIK .A // ARCHIVE_V5 ENGINE
 * Boot Curtain, Masked Hero Stagger, Magnetic Buttons, Spotlight 3D Cards,
 * Smooth Lerp Cursor (Desktop Only), Text Scramble, Scroll Reveal & IST Clock.
 */

(function () {
    "use strict";

    const bootLogs = [
        "INIT_ARCHIVE_V5...",
        "NODE: CALICUT // KERALA_IN",
        "TRAINING: OFFENSO_HACKERS_ACADEMY",
        "DEGREE: BCA_CAS_NADAPURAM",
        "MOUNT_OS: KALI_LINUX_READY",
        "SYNC: PORTSWIGGER_TRYHACKME_PICOCTF",
        "LOAD_DEPLOYMENTS: CASN_2026 // DISHA_2026",
        "SIGNAL_LOCKED: WELCOME_ASHDHARMIK"
    ];

    // 1. Snappy Cinematic Boot Curtain (~1.6s total)
    function initLoader() {
        const curtain = document.getElementById("loader-curtain");
        const pctEl = document.getElementById("loader-pct");
        const fillEl = document.getElementById("loader-fill");
        const streamEl = document.getElementById("loader-stream");
        const dateEl = document.getElementById("loader-date");

        if (dateEl) {
            const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
            const d = new Date();
            dateEl.textContent = months[d.getMonth()] + "_" + d.getFullYear();
        }

        if (!curtain || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.body.classList.remove("is-loading");
            document.body.classList.add("hero-ready");
            return;
        }

        let progress = 0;
        let logIdx = 0;

        const timer = setInterval(() => {
            progress += Math.floor(Math.random() * 11) + 7;
            if (progress > 100) progress = 100;

            if (pctEl) pctEl.textContent = String(progress).padStart(3, "0") + "%";
            if (fillEl) fillEl.style.width = progress + "%";

            if (streamEl && logIdx < bootLogs.length && (progress >= (logIdx + 1) * 12 || progress === 100)) {
                const line = document.createElement("div");
                line.textContent = "> " + bootLogs[logIdx++];
                streamEl.prepend(line);
            }

            if (progress === 100) {
                clearInterval(timer);
                setTimeout(() => {
                    curtain.classList.add("is-exit");
                    document.body.classList.remove("is-loading");
                    setTimeout(() => {
                        document.body.classList.add("hero-ready");
                    }, 220);
                }, 320);
            }
        }, 70);
    }

    // 2. Live IST 24h Clock & Year
    function initHud() {
        const clock = document.getElementById("hud-clock");
        const year = document.getElementById("year");
        const header = document.getElementById("hud-header");
        const meter = document.getElementById("scroll-meter");

        if (year) year.textContent = new Date().getFullYear();

        if (clock) {
            const tick = () => {
                clock.textContent = new Date().toLocaleTimeString("en-GB", {
                    timeZone: "Asia/Kolkata",
                    hour12: false
                }) + " IST";
            };
            tick();
            setInterval(tick, 1000);
        }

        const onScroll = () => {
            const y = window.scrollY;
            if (header) header.classList.toggle("is-scrolled", y > 40);
            if (meter) {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                meter.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0).toFixed(1) + "%";
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    // 3. Mobile Fullscreen Drawer
    function initMobileMenu() {
        const burger = document.getElementById("hud-burger");
        const overlay = document.getElementById("mobile-overlay");
        if (!burger || !overlay) return;

        const toggle = (open) => {
            burger.classList.toggle("is-open", open);
            overlay.classList.toggle("is-open", open);
            burger.setAttribute("aria-expanded", String(open));
            overlay.setAttribute("aria-hidden", String(!open));
            document.body.style.overflow = open ? "hidden" : "";
        };

        burger.addEventListener("click", () => toggle(!overlay.classList.contains("is-open")));
        overlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    }

    // 4. Desktop Dual-Layer Smooth Cursor (Auto-disabled on touch/mobile)
    function initCursor() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        const layer = document.querySelector(".cursor-layer");
        const dot = document.getElementById("cursor-dot");
        const ring = document.getElementById("cursor-ring");
        if (!layer || !dot || !ring) return;

        document.body.classList.add("has-cursor");

        let mx = window.innerWidth / 2;
        let my = window.innerHeight / 2;
        let rx = mx;
        let ry = my;

        document.addEventListener("mousemove", (e) => {
            mx = e.clientX;
            my = e.clientY;
            dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        });

        const render = () => {
            rx += (mx - rx) * 0.14;
            ry += (my - ry) * 0.14;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(render);
        };
        render();

        const targets = document.querySelectorAll("a, button, .glass-card, .proj-row, .c-card");
        targets.forEach((el) => {
            el.addEventListener("mouseenter", () => layer.classList.add("is-hover"));
            el.addEventListener("mouseleave", () => layer.classList.remove("is-hover"));
        });
    }

    // 5. Magnetic Hover Pull + 3D Spotlight Card Tilt (Desktop Only)
    function initMotionFX() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        // Magnetic buttons
        document.querySelectorAll(".magnetic").forEach((el) => {
            el.addEventListener("mousemove", (e) => {
                const r = el.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
                const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
                el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            });
            el.addEventListener("mouseleave", () => {
                el.style.transform = "";
            });
        });

        // 3D Tilt + Radial Spotlight on cards
        document.querySelectorAll(".tilt-card").forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const r = card.getBoundingClientRect();
                const x = e.clientX - r.left;
                const y = e.clientY - r.top;
                card.style.setProperty("--mx", x + "px");
                card.style.setProperty("--my", y + "px");

                const rx = ((y / r.height) - 0.5) * -5;
                const ry = ((x / r.width) - 0.5) * 5;
                card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });

        // Subtle Cyber Text Scramble on Nav Links
        const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";
        document.querySelectorAll(".hud-link[data-scramble]").forEach((link) => {
            const label = link.dataset.scramble;
            const numSpan = link.querySelector("span");
            const numHTML = numSpan ? numSpan.outerHTML + " " : "";

            link.addEventListener("mouseenter", () => {
                let iter = 0;
                const iv = setInterval(() => {
                    const out = label
                        .split("")
                        .map((ch, idx) => (idx < iter ? label[idx] : glyphs[Math.floor(Math.random() * glyphs.length)]))
                        .join("");
                    link.innerHTML = numHTML + out;
                    iter += 0.5;
                    if (iter >= label.length) {
                        clearInterval(iv);
                        link.innerHTML = numHTML + label;
                    }
                }, 22);
            });
        });
    }

    // 6. Scroll Reveal Observer
    function initReveal() {
        const els = document.querySelectorAll(".reveal-up");
        if (!els.length) return;

        if (!("IntersectionObserver" in window)) {
            els.forEach((el) => el.classList.add("is-active"));
            return;
        }

        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-active");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        els.forEach((el) => obs.observe(el));
    }

    // 7. Copy Email + Toast
    function initCopy() {
        const btn = document.getElementById("copy-email");
        const toast = document.getElementById("copy-toast");
        if (!btn) return;

        let t;
        btn.addEventListener("click", async () => {
            const email = btn.dataset.email;
            if (!email) return;
            try {
                await navigator.clipboard.writeText(email);
                btn.textContent = "COPIED";
                if (toast) {
                    toast.classList.add("is-shown");
                    clearTimeout(t);
                    t = setTimeout(() => toast.classList.remove("is-shown"), 1900);
                }
                setTimeout(() => (btn.textContent = "COPY"), 1700);
            } catch {
                btn.textContent = "DONE";
            }
        });
    }

    function bootstrap() {
        initLoader();
        initHud();
        initMobileMenu();
        initCursor();
        initMotionFX();
        initReveal();
        initCopy();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootstrap);
    } else {
        bootstrap();
    }
})();
