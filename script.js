// script.js

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('#navMenu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Theme Switcher
const themeSwitcher = document.querySelector('.theme-switcher');
const themeIcon = themeSwitcher.querySelector('i');

// Initialize theme from localStorage or system preference
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        document.body.classList.remove('dark-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Toggle theme function
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme');
    
    if (isDark) {
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        localStorage.setItem('theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Event listener for theme switcher
themeSwitcher.addEventListener('click', toggleTheme);

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        if (e.matches) {
            document.body.classList.add('dark-theme');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            document.body.classList.remove('dark-theme');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }
});

// Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Validate email format
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Validate name doesn't contain numbers
    function isValidName(name) {
        return !/\d/.test(name);
    }

    // Validate form on submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        // Reset errors
        nameError.style.display = 'none';
        emailError.style.display = 'none';
        subjectError.style.display = 'none';
        messageError.style.display = 'none';
        nameInput.classList.remove('invalid');
        emailInput.classList.remove('invalid');
        subjectInput.classList.remove('invalid');
        messageInput.classList.remove('invalid');

        // Validate name
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required';
            nameError.style.display = 'block';
            nameInput.classList.add('invalid');
            isValid = false;
        } else if (!isValidName(nameInput.value.trim())) {
            nameError.textContent = 'Name should not contain numbers';
            nameError.style.display = 'block';
            nameInput.classList.add('invalid');
            isValid = false;
        }

        // Validate email
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required';
            emailError.style.display = 'block';
            emailInput.classList.add('invalid');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            emailError.textContent = 'Please enter a valid email address';
            emailError.style.display = 'block';
            emailInput.classList.add('invalid');
            isValid = false;
        }

        // Validate subject
        if (subjectInput.value === '' || subjectInput.value === null) {
            subjectError.textContent = 'Please select a subject';
            subjectError.style.display = 'block';
            subjectInput.classList.add('invalid');
            isValid = false;
        }

        // Validate message
        if (messageInput.value.trim() === '') {
            messageError.textContent = 'Message is required';
            messageError.style.display = 'block';
            messageInput.classList.add('invalid');
            isValid = false;
        } else if (messageInput.value.trim().length < 10) {
            messageError.textContent = 'Message should be at least 10 characters';
            messageError.style.display = 'block';
            messageInput.classList.add('invalid');
            isValid = false;
        }

        // If form is valid, submit it
        if (isValid) {
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            submitBtn.innerHTML = `
                <i class="fas fa-spinner fa-spin"></i>
                Sending...
            `;
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = `
                    <i class="fas fa-check"></i>
                    Message Sent!
                `;

                // Add visual feedback for valid inputs
                nameInput.classList.add('valid');
                emailInput.classList.add('valid');
                subjectInput.classList.add('valid');
                messageInput.classList.add('valid');

                // Reset form after 2 seconds
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;

                    // Remove validation classes
                    nameInput.classList.remove('valid');
                    emailInput.classList.remove('valid');
                    subjectInput.classList.remove('valid');
                    messageInput.classList.remove('valid');
                }, 2000);
            }, 1500);
        }
    });

    // Real-time validation for name
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required';
            nameError.style.display = 'block';
            nameInput.classList.add('invalid');
            nameInput.classList.remove('valid');
        } else if (!isValidName(nameInput.value.trim())) {
            nameError.textContent = 'Name should not contain numbers';
            nameError.style.display = 'block';
            nameInput.classList.add('invalid');
            nameInput.classList.remove('valid');
        } else {
            nameError.style.display = 'none';
            nameInput.classList.remove('invalid');
            nameInput.classList.add('valid');
        }
    });

    // Real-time validation for email
    emailInput.addEventListener('input', () => {
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required';
            emailError.style.display = 'block';
            emailInput.classList.add('invalid');
            emailInput.classList.remove('valid');
        } else if (!isValidEmail(emailInput.value)) {
            emailError.textContent = 'Please enter a valid email address';
            emailError.style.display = 'block';
            emailInput.classList.add('invalid');
            emailInput.classList.remove('valid');
        } else {
            emailError.style.display = 'none';
            emailInput.classList.remove('invalid');
            emailInput.classList.add('valid');
        }
    });

    // Real-time validation for subject
    subjectInput.addEventListener('change', () => {
        if (subjectInput.value === '' || subjectInput.value === null) {
            subjectError.textContent = 'Please select a subject';
            subjectError.style.display = 'block';
            subjectInput.classList.add('invalid');
            subjectInput.classList.remove('valid');
        } else {
            subjectError.style.display = 'none';
            subjectInput.classList.remove('invalid');
            subjectInput.classList.add('valid');
        }
    });

    // Real-time validation for message
    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() === '') {
            messageError.textContent = 'Message is required';
            messageError.style.display = 'block';
            messageInput.classList.add('invalid');
            messageInput.classList.remove('valid');
        } else if (messageInput.value.trim().length < 10) {
            messageError.textContent = 'Message should be at least 10 characters';
            messageError.style.display = 'block';
            messageInput.classList.add('invalid');
            messageInput.classList.remove('valid');
        } else {
            messageError.style.display = 'none';
            messageInput.classList.remove('invalid');
            messageInput.classList.add('valid');
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animate skill bars on scroll
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        const rect = bar.getBoundingClientRect();
        const isVisible = (rect.top <= window.innerHeight && rect.bottom >= 0);
        
        if (isVisible) {
            bar.style.width = level + '%';
        }
    });
}

// Initialize skill bars animation
window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// Add hover effects to skills
const skills = document.querySelectorAll('.skill');
skills.forEach(skill => {
    skill.addEventListener('mouseover', () => {
        skill.style.transform = 'translateY(-5px)';
        skill.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
    skill.addEventListener('mouseout', () => {
        skill.style.transform = '';
        skill.style.boxShadow = '';
    });
});

// Typing animation for hero section
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing animation on hero section
const heroTitle = document.querySelector('.hero-title .name');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    setTimeout(() => {
        typeWriter(heroTitle, originalText, 100);
    }, 1000);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    animateSkillBars();
});