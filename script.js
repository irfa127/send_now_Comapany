/**
 * LUMINA CORE SCRIPT
 * Handles navigation, scroll effects, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollHeader();
    initFormValidation();
});

/**
 * Mobile Navigation Logic
 */
function initNavigation() {
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    const navClose = document.getElementById('navClose');
    const navLinks = document.querySelectorAll('.nav-link');

    // Show Menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    // Hide Menu
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Hide menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });
}

/**
 * Header Scroll Effect
 * Adds a shadow and background color when the user scrolls.
 */
function initScrollHeader() {
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY >= 50) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }
    });
}

/**
 * Professional Form Validation
 */
function initFormValidation() {
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Field Definitions
        const fields = [
            {
                id: 'name',
                errorId: 'nameError',
                validate: val => val.trim().length >= 2,
                errorMessage: 'Please enter at least 2 characters.'
            },
            {
                id: 'email',
                errorId: 'emailError',
                validate: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
                errorMessage: 'Enter a valid email address.'
            },
            {
                id: 'message',
                errorId: 'messageError',
                validate: val => val.trim().length >= 10,
                errorMessage: 'Message should be at least 10 characters.'
            }
        ];

        let isFormValid = true;

        // Execute Validation
        fields.forEach(field => {
            const input = document.getElementById(field.id);
            const errorElement = document.getElementById(field.errorId);

            if (!field.validate(input.value)) {
                errorElement.textContent = field.errorMessage;
                input.style.borderColor = 'var(--error-color)';
                isFormValid = false;
            } else {
                errorElement.textContent = '';
                input.style.borderColor = 'var(--border-color)';
            }
        });

        // Successful Submission
        if (isFormValid) {
            console.log('Form Data:', {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            });

            // UI Feedback
            form.reset();
            successMsg.style.display = 'block';

            // Reset borders
            fields.forEach(f => {
                document.getElementById(f.id).style.borderColor = 'var(--border-color)';
            });

            // Auto-hide success message
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }
    });

    // Real-time validation clear
    form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = 'var(--primary)';
            const errorId = input.id + 'Error';
            const errorElement = document.getElementById(errorId);
            if (errorElement) errorElement.textContent = '';
        });
    });
}
