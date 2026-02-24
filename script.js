/**
 * LUMINA ULTRA CORE
 * High-performance motion logic & smooth state management.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initParallax();
    initRevealSystem();
    initScrollProgress();
    initRippleButtons();
    initValidation();
});

/**
 * Mobile Drawer & UI Locks
 */
function initNavigation() {
    const header = document.getElementById('header');
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    const navClose = document.getElementById('navClose');
    const overlay = document.getElementById('menuOverlay');

    const toggleMenu = (show) => {
        document.body.classList.toggle('show-menu', show);
        document.body.style.overflow = show ? 'hidden' : '';
    };

    if (navToggle) navToggle.addEventListener('click', () => toggleMenu(true));

    if (navClose || overlay) {
        [navClose, overlay].forEach(el => {
            if (el) el.addEventListener('click', () => toggleMenu(false));
        });
    }

    // Auto-close menu when clicking links
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => toggleMenu(false));
    });

    // Header Scroll State
    window.addEventListener('scroll', () => {
        header.classList.toggle('scroll-header', window.scrollY > 50);
    });
}

/**
 * High-Performance Mouse Parallax (Optimized with RAF)
 */
function initParallax() {
    const card = document.getElementById('parallaxCard');
    if (!card || window.innerWidth <= 1024) return;

    let ticket = null;

    document.addEventListener('mousemove', (e) => {
        if (ticket) cancelAnimationFrame(ticket);

        ticket = requestAnimationFrame(() => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    });

    // Reset on mouse leave
    document.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });
}

/**
 * Staggered Reveal Logic
 */
function initRevealSystem() {
    const revealItems = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealItems.forEach(item => observer.observe(item));
}

/**
 * Visual Scroll Progress
 */
function initScrollProgress() {
    const bar = document.getElementById('progressFill');
    window.addEventListener('scroll', () => {
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / height) * 100;
        bar.style.width = `${scrolled}%`;
    });
}

/**
 * Material-style Ripple Effect
 */
function initRippleButtons() {
    const buttons = document.querySelectorAll('.btn-ripple');

    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;

            const ripple = document.createElement('span');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.classList.add('ripple-overlay');

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/**
 * High-End Form Handling
 */
function initValidation() {
    const form = document.getElementById('luminaForm');
    const success = document.getElementById('formSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const data = {
            name: document.getElementById('name'),
            email: document.getElementById('email'),
            message: document.getElementById('message')
        };

        let isValid = true;

        Object.keys(data).forEach(key => {
            const input = data[key];
            const isEmail = input.type === 'email';
            const value = input.value.trim();

            let fieldValid = value.length > 0;
            if (isEmail) fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

            if (!fieldValid) {
                input.parentElement.classList.add('shake');
                input.style.borderColor = 'var(--accent)';
                isValid = false;
                setTimeout(() => input.parentElement.classList.remove('shake'), 400);
            } else {
                input.style.borderColor = 'var(--primary)';
            }
        });

        if (isValid) {
            // Animated Success Transition
            form.style.opacity = '0';
            setTimeout(() => {
                form.style.display = 'none';
                success.style.display = 'flex';
                // Trigger success icon scale
                setTimeout(() => {
                    success.querySelector('.success-icon').style.transform = 'scale(1.2)';
                }, 100);
            }, 400);
        }
    });

    // Real-time error cleanup
    form.querySelectorAll('.input-ctrl').forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = 'var(--border)';
        });
    });
}
