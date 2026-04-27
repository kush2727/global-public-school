// ==================== MOBILE MENU TOGGLE ==================== 
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== SCROLL TO TOP FUNCTION ==================== 
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== SMOOTH SCROLLING ==================== 
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        document.getElementById('hamburger').classList.remove('active');
        document.getElementById('navMenu').classList.remove('active');
    }
}

// ==================== MODAL FUNCTIONS ==================== 
function openAdmissionForm() {
    const modal = document.getElementById('admissionModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeAdmissionForm() {
    const modal = document.getElementById('admissionModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('admissionModal');
    if (modal && event.target === modal) {
        closeAdmissionForm();
    }
});

// ==================== VIRTUAL TOUR ==================== 
function openVirtualTour() {
    // Open admission form for campus visit inquiry
    openAdmissionForm();
}

// ==================== FORM SUBMISSIONS ==================== 
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your enquiry! We will contact you soon.');
        contactForm.reset();
    });
}

const admissionForm = document.getElementById('admissionForm');
if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your admission enquiry! Our team will contact you shortly.');
        admissionForm.reset();
        closeAdmissionForm();
    });
}

// ==================== ANIMATED COUNTERS ==================== 
function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(element => {
        const target = parseInt(element.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                setTimeout(updateCounter, 30);
            } else {
                element.textContent = target + (target === 100 ? '%' : '+');
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when section is in view
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.classList.contains('academic-excellence')) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const academicSection = document.querySelector('.academic-excellence');
if (academicSection) {
    observer.observe(academicSection);
}

// ==================== SCROLL ANIMATIONS ==================== 
const observerAOS = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('[data-aos]').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observerAOS.observe(element);
});

// ==================== NAVBAR SCROLL EFFECT ==================== 
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ==================== LAZY LOADING IMAGES ==================== 
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== ACTIVE NAV LINK ==================== 
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== PRELOAD CRITICAL RESOURCES ==================== 
window.addEventListener('load', () => {
    // Optimize performance
    console.log('Website loaded successfully');
});

// ==================== ACCESSIBILITY ==================== 
// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAdmissionForm();
    }
});

// ==================== PERFORMANCE OPTIMIZATION ==================== 
// Debounce function for scroll events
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

// ==================== WHATSAPP INTEGRATION ==================== 
const whatsappBtn = document.querySelector('.whatsapp-btn');
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', (e) => {
        const message = encodeURIComponent('Hello! I am interested in admissions at Global Public School.');
        // WhatsApp link is already in HTML, this just adds tracking
    });
}

// ==================== CALL BUTTON FOR MOBILE ==================== 
const callBtn = document.querySelector('.call-btn');
if (callBtn) {
    callBtn.addEventListener('click', (e) => {
        // Call link is already in HTML
    });
}

// ==================== FORM VALIDATION ==================== 
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone.replace(/\D/g, ''));
}

// Add validation to forms
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        const emailInput = form.querySelector('input[type="email"]');
        const phoneInput = form.querySelector('input[type="tel"]');
        
        if (emailInput && !validateEmail(emailInput.value)) {
            e.preventDefault();
            alert('Please enter a valid email address');
            return;
        }
        
        if (phoneInput && !validatePhone(phoneInput.value)) {
            e.preventDefault();
            alert('Please enter a valid 10-digit phone number');
            return;
        }
    });
});

// ==================== SMOOTH PAGE LOAD ==================== 
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ==================== PRINT STYLES ==================== 
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.whatsapp-btn, .call-btn, .hamburger').forEach(el => {
        el.style.display = 'none';
    });
});

window.addEventListener('afterprint', () => {
    document.querySelectorAll('.whatsapp-btn, .call-btn, .hamburger').forEach(el => {
        el.style.display = '';
    });
});

// ==================== DYNAMIC YEAR IN FOOTER ==================== 
document.addEventListener('DOMContentLoaded', () => {
    const year = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p');
    if (footerText) {
        footerText.textContent = `© ${year} Global Public School. All rights reserved. | Privacy Policy | Terms & Conditions`;
    }
});

// ==================== SCROLL TO TOP BUTTON ==================== 
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 180px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: var(--primary-green);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 998;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'scale(1)';
});

// ==================== ANALYTICS TRACKING ==================== 
// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        console.log('Button clicked:', btn.textContent);
    });
});

// ==================== NOTIFICATION SYSTEM ==================== 
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== INITIALIZATION ==================== 
console.log('Global Public School Website - Loaded Successfully');
