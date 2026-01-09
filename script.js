/**
 * ASHDHARMIK PORTFOLIO ENGINE v4.0.1
 * ELITE UI HANDLER & ANIMATION CONTROLLER
 */

// --- [1] LOG STREAM DATA ---
const logData = [
    "ATTACHING_SECURE_KERNEL...",
    "HANDSHAKE: OFFENSO_ACADEMY_CALICUT",
    "UPLINK: ASH_SEC_CORE_01",
    "SYNCING_STRATEGIC_LOGIC...",
    "FOUNDATION: +2_COMMERCE_VERIFIED",
    "LOAD_OS: KALI_LINUX_ACTIVE",
    "RECRUITING_UI_MODULES...",
    "NODES: PORTSWIGGER_TRYHACKME",
    "CALIBRATING_OPTICAL_SENSORS...",
    "DECODING_BIO_MANIFEST...",
    "ACCESS_GRANTED: WELCOME_ASHDHARMIK"
];

// --- [2] SYSTEM LOADER ENGINE ---
function initLoader() {
    let progress = 0;
    const pctTxt = document.getElementById('load-pct');
    const thumb = document.querySelector('.progress-thumb');
    const stream = document.getElementById('stream-lines');
    const portal = document.getElementById('loader-portal');
    
    // Safety check for critical elements
    if (!pctTxt || !thumb || !stream || !portal) {
        console.error("Loader elements missing from DOM.");
        return;
    }

    const interval = setInterval(() => {
        // Natural progress pacing
        progress += Math.floor(Math.random() * 8) + 2;
        if (progress > 100) progress = 100;
        
        pctTxt.innerText = progress.toString().padStart(3, '0');
        thumb.style.width = progress + "%";
        
        // Dynamic log injection
        if (progress % 12 === 0 || progress === 100) {
            const line = document.createElement('div');
            line.innerText = "> " + logData[Math.floor(Math.random() * logData.length)];
            stream.prepend(line);
        }

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                // Exit Loader Sequence with safety gate
                portal.style.transform = 'translateY(-100%)';
                document.body.classList.remove('is-loading');
                
                // Trigger Entrance
                triggerHero();
            }, 800);
        }
    }, 100);
}

// --- [3] ENTRANCE SEQUENCES ---
function triggerHero() {
    const hLabels = document.querySelectorAll('.h-sub-label');
    const hTitle = document.querySelector('.h-main-title');
    const hDesc = document.querySelector('.hero-body-content');

    if (hLabels) hLabels.forEach(el => el.style.transform = 'translateY(0)');
    
    setTimeout(() => {
        if (hTitle) hTitle.style.transform = 'translateY(0)';
    }, 400);

    setTimeout(() => {
        if (hDesc) hDesc.classList.add('is-active');
    }, 1000);
}

// --- [4] HUD UTILITIES ---
function initHud() {
    // 24-Hour Clock
    const clock = document.getElementById('nav-clock');
    if (clock) {
        setInterval(() => {
            const now = new Date();
            clock.innerText = now.toLocaleTimeString('en-GB', { hour12: false });
        }, 1000);
    }

    // Nav Scroll Smoothing
    const nav = document.querySelector('.hud-nav');
    window.addEventListener('scroll', () => {
        if (!nav) return;
        if (window.scrollY > 50) nav.classList.add('is-scrolled');
        else nav.classList.remove('is-scrolled');
    });
}

// --- [5] CURSOR ENGINE ---
function initCursor() {
    const main = document.querySelector('.cursor-main');
    const follow = document.querySelector('.cursor-follow');
    if (!main || !follow) return;

    let mouseX = 0, mouseY = 0;
    let followX = 0, followY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        main.style.left = mouseX + 'px';
        main.style.top = mouseY + 'px';
    });

    const animate = () => {
        followX += (mouseX - followX) * 0.1;
        followY += (mouseY - followY) * 0.1;
        
        follow.style.left = followX + 'px';
        follow.style.top = followY + 'px';
        
        requestAnimationFrame(animate);
    };
    animate();

    const interactives = document.querySelectorAll('a, .cred-node, .repo-item, .bento-box');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            main.style.width = '40px';
            main.style.height = '40px';
            main.style.opacity = '0.2';
            follow.style.transform = 'translate(-50%, -50%) scale(1.5)';
            follow.style.opacity = '1';
        });
        el.addEventListener('mouseleave', () => {
            main.style.width = '10px';
            main.style.height = '10px';
            main.style.opacity = '1';
            follow.style.transform = 'translate(-50%, -50%) scale(1)';
            follow.style.opacity = '0.3';
        });
    });
}

// --- [6] REVEAL OBSERVER ---
function initObserver() {
    const options = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-active');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    document.querySelectorAll('.reveal-up, .reveal-stagger').forEach(el => {
        observer.observe(el);
    });
}

// --- [7] SECURE BOOTSTRAP ---
function bootstrap() {
    // This is the gatekeeper function
    initLoader();
    initHud();
    initCursor();
    initObserver();
    
    // Dynamic Date Update
    const dDate = document.getElementById('dynamic-date');
    if (dDate) {
        const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        const d = new Date();
        dDate.innerText = months[d.getMonth()] + "_" + d.getFullYear();
    }
}

// Ensure deployment never hangs
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
} else {
    bootstrap();
}