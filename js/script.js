// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Active navigation on scroll using IntersectionObserver
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        try {
            // Send to Formspree
            const response = await fetch('https://formspree.io/f/xdabjpnw', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Success message
                formMessage.classList.remove('hidden');
                formMessage.classList.add('bg-green-500/20', 'text-green-400', 'border', 'border-green-500/30');
                formMessage.textContent = '✓ Thank you! Your message has been sent successfully.';
                
                // Reset form
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.classList.add('hidden');
                    formMessage.classList.remove('bg-green-500/20', 'text-green-400', 'border', 'border-green-500/30');
                }, 5000);
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            // Error message
            formMessage.classList.remove('hidden');
            formMessage.classList.add('bg-red-500/20', 'text-red-400', 'border', 'border-red-500/30');
            formMessage.textContent = '✗ Error sending message. Please try again or contact me directly.';
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }
    });
}

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.querySelector('.nav-menu');
menuBtn.addEventListener('click', () => {
    menuBtn.setAttribute('aria-expanded', navMenu.classList.toggle('open'));
});
navMenu.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
});

// Scroll reveal & entrance animations
const revealTargets = document.querySelectorAll(
    '.sec-head, .about-header, .about-image, .about-content, .xp-grid > div, #skills .grid > div, #skills h3, #skills .mt-20, #projects .group, #contact .rounded-3xl, footer .grid > div'
);
if (revealTargets.length) {
    document.documentElement.classList.add('js');
    revealTargets.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(i % 4) * 90}ms`;
    });
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => revealObserver.observe(el));
}

// Grow skill bars when the skills box is visible
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillsSection.classList.add('skills-in');
                skillObserver.disconnect();
            }
        });
    }, { threshold: 0.2 });
    skillObserver.observe(skillsSection);
}
