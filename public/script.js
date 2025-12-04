// ============================================
// PIO W.L.L - Website JavaScript
// Modern Interactivity & Animations
// ============================================

// DOM Elements
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const statNumbers = document.querySelectorAll('.stat-number');

// Navbar Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// Counter Animation for Statistics
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Animate counters when stats section is visible
            if (entry.target.classList.contains('about')) {
                statNumbers.forEach(stat => {
                    if (!stat.classList.contains('animated')) {
                        stat.classList.add('animated');
                        animateCounter(stat);
                    }
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    observer.observe(section);
});

// Observe service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    observer.observe(card);
    card.style.animationDelay = `${index * 0.1}s`;
});

// Observe why items
const whyItems = document.querySelectorAll('.why-item');
whyItems.forEach((item, index) => {
    observer.observe(item);
    item.style.animationDelay = `${index * 0.1}s`;
});

// Contact Form Handling
if (contactForm) {
    // Setup real-time validation
    if (typeof setupRealTimeValidation !== 'undefined') {
        setupRealTimeValidation(contactForm, {
            name: validators.name,
            email: validators.email,
            phone: validators.phone,
            service: validators.service,
            message: validators.message
        });
    }
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Client-side validation
        let isValid = true;
        if (typeof validateForm !== 'undefined') {
            isValid = validateForm(contactForm, {
                name: validators.name,
                email: validators.email,
                phone: validators.phone,
                service: validators.service,
                message: validators.message
            });
        }
        
        if (!isValid) {
            showFormMessage('Please fix the errors in the form before submitting.', 'error', contactForm);
            return;
        }
        
        // Disable submit button
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            service: document.getElementById('service').value,
            message: document.getElementById('message').value.trim()
        };
        
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                showFormMessage(data.message || 'Thank you for your message! We will get back to you soon.', 'success');
                contactForm.reset();
            } else {
                // Handle validation errors
                if (data.errors && Array.isArray(data.errors)) {
                    const errorMessages = data.errors.map(err => err.msg || err.message).join(', ');
                    showFormMessage(errorMessages || data.message || 'Please check your input and try again.', 'error');
                } else {
                    showFormMessage(data.message || 'Something went wrong. Please try again.', 'error');
                }
            }
        } catch (error) {
            console.error('Contact form error:', error);
            showFormMessage('Network error. Please check your connection and try again.', 'error');
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}


// Application Form Handling
const applicationForm = document.getElementById('applicationForm');
const resumeInput = document.getElementById('resume');
const resumeFileName = document.getElementById('resumeFileName');
const fileLabel = resumeInput?.closest('.file-label');

// Update file label when file is selected
if (resumeInput && fileLabel) {
    resumeInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            fileLabel.classList.add('has-file');
            resumeFileName.textContent = file.name;
        } else {
            fileLabel.classList.remove('has-file');
            resumeFileName.textContent = 'Upload Resume (PDF, DOCX - Max 10MB)';
        }
    });
}

// Handle application form submission
if (applicationForm) {
    // Setup real-time validation
    if (typeof setupRealTimeValidation !== 'undefined') {
        setupRealTimeValidation(applicationForm, {
            firstName: validators.name,
            lastName: validators.name,
            email: validators.email,
            phone: validators.phone,
            position: validators.position
        });
    }
    
    applicationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Client-side validation
        let isValid = true;
        if (typeof validateForm !== 'undefined') {
            isValid = validateForm(applicationForm, {
                firstName: validators.name,
                lastName: validators.name,
                email: validators.email,
                phone: validators.phone,
                position: validators.position
            });
        }
        
        // Validate resume file
        const resumeFile = resumeInput.files[0];
        if (typeof validators !== 'undefined' && validators.resume) {
            const resumeError = validators.resume(resumeFile);
            if (resumeError) {
                validateField(resumeInput, () => resumeError);
                isValid = false;
            }
        } else if (!resumeFile) {
            showFormMessage('Please upload your resume (PDF or DOCX).', 'error', applicationForm);
            isValid = false;
        }
        
        if (!isValid) {
            showFormMessage('Please fix the errors in the form before submitting.', 'error', applicationForm);
            return;
        }
        
        // Disable submit button
        const submitBtn = applicationForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        
        // Create FormData for file upload
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const name = `${firstName} ${lastName}`.trim();
        
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', document.getElementById('applicantEmail').value.trim());
        formData.append('phone', document.getElementById('applicantPhone').value.trim());
        formData.append('position', document.getElementById('position').value.trim());
        formData.append('coverLetter', document.getElementById('coverLetter').value.trim());
        formData.append('experience', document.getElementById('experience').value.trim());
        
        formData.append('resume', resumeFile);
        
        try {
            const response = await fetch('/api/send-resume', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                showFormMessage(data.message || 'Resume submitted successfully and sent to HR team!', 'success', applicationForm);
                applicationForm.reset();
                if (fileLabel) {
                    fileLabel.classList.remove('has-file');
                    resumeFileName.textContent = 'Upload Resume (PDF, DOCX - Max 10MB)';
                }
            } else {
                // Handle validation errors
                if (data.errors && Array.isArray(data.errors)) {
                    const errorMessages = data.errors.map(err => err.msg || err.message).join(', ');
                    showFormMessage(errorMessages || data.message || 'Please check your input and try again.', 'error', applicationForm);
                } else {
                    showFormMessage(data.message || 'Something went wrong. Please try again.', 'error', applicationForm);
                }
            }
        } catch (error) {
            console.error('Application form error:', error);
            showFormMessage('Network error. Please check your connection and try again.', 'error', applicationForm);
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// Update showFormMessage to accept form parameter
function showFormMessage(message, type, form = contactForm) {
    // Remove existing message if any
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message ${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
        padding: 1rem 1.5rem;
        margin-top: 1rem;
        border-radius: 12px;
        font-weight: 500;
        animation: fadeInUp 0.3s ease-out;
        ${type === 'success' 
            ? 'background: #d1fae5; color: #065f46; border: 2px solid #6ee7b7;' 
            : 'background: #fee2e2; color: #991b1b; border: 2px solid #fca5a5;'
        }
    `;
    
    form.appendChild(messageEl);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageEl.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => messageEl.remove(), 300);
    }, 5000);
}

// Parallax Effect for Hero Section (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add fade-out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(style);

// Lazy Loading Images (if you add images later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Performance: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
const debouncedActivateNavLink = debounce(activateNavLink, 10);
window.addEventListener('scroll', debouncedActivateNavLink);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active nav link
    activateNavLink();
    
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    console.log('PIO W.L.L website loaded successfully!');
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }, 250);
});

