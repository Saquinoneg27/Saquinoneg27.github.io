/**
 * ============================================
 * PORTFOLIO JAVASCRIPT - DATA ANALYST PORTFOLIO
 * Interactive features and animations
 * ============================================
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features when page loads
    initLoadingScreen();
    initNavigation();
    initSectionSwitching();
    initAnimations();
    initContactForm();
    initSkillBars();
    initStatsCounter();
    initScrollEffects();
});

// ===== LOADING SCREEN =====
/**
 * Handles the loading screen animation and removal
 */
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Simulate loading progress
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        // Remove from DOM after animation completes
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
}

// ===== NAVIGATION =====
/**
 * Initializes navigation menu functionality
 * - Smooth scrolling to sections
 * - Active link highlighting
 * - Mobile menu toggle
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    // Handle navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            
            // Update active states
            updateActiveNavLink(this);
            switchSection(targetSection);
            
            // Close mobile menu if open
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
            }
        });
    });
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinksContainer.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavOnScroll);
}

/**
 * Updates the active navigation link
 * @param {HTMLElement} activeLink - The link to mark as active
 */
function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

/**
 * Updates active navigation link based on scroll position
 */
function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentSection) {
            link.classList.add('active');
        }
    });
}

// ===== SECTION SWITCHING =====
/**
 * Switches between portfolio sections
 * @param {string} sectionId - The ID of the section to show
 */
function switchSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    const targetSection = document.getElementById(sectionId);
    
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    if (targetSection) {
        setTimeout(() => {
            targetSection.classList.add('active');
            // Scroll to top of section
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        }, 100);
    }
}

/**
 * Scrolls to a specific section (used by buttons)
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        switchSection(sectionId);
    }
}

// ===== ANIMATIONS =====
/**
 * Initializes scroll-triggered animations
 * Uses Intersection Observer API for performance
 */
function initAnimations() {
    // Create intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    const animateElements = document.querySelectorAll(
        '.about-card, .stat-card, .skill-category, .project-card, .timeline-item'
    );
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Add CSS for animate-in class
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ===== SKILL BARS =====
/**
 * Animates skill progress bars when they come into view
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const level = skillBar.getAttribute('data-level');
                
                // Animate the skill bar
                setTimeout(() => {
                    skillBar.style.width = level + '%';
                }, 200);
                
                skillObserver.unobserve(skillBar);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// ===== STATS COUNTER =====
/**
 * Animates the statistics counter numbers
 */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const target = parseInt(statNumber.getAttribute('data-target'));
                
                animateCounter(statNumber, target);
                statsObserver.unobserve(statNumber);
            }
        });
    }, {
        threshold: 0.5
    });
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

/**
 * Animates a counter from 0 to target value
 * @param {HTMLElement} element - The element containing the number
 * @param {number} target - The target number to count to
 */
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50; // 50 steps for smooth animation
    const duration = 2000; // 2 seconds
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ===== SCROLL EFFECTS =====
/**
 * Initializes scroll-based visual effects
 */
function initScrollEffects() {
    let lastScroll = 0;
    const navMenu = document.getElementById('nav-menu');
    
    // Navbar hide/show on scroll
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down
            navMenu.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navMenu.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Parallax effect for home section
    const homeSection = document.getElementById('home');
    if (homeSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = homeSection.querySelector('.home-visual');
            if (parallax && scrolled < window.innerHeight) {
                parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
                parallax.style.opacity = 1 - (scrolled / window.innerHeight);
            }
        });
    }
}

// ===== CONTACT FORM =====
/**
 * Handles contact form submission
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Validate form
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate form submission
            // In a real implementation, you would send this to a server
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.querySelector('span').textContent;
            
            submitButton.querySelector('span').textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showNotification('Thank you! Your message has been sent.', 'success');
                contactForm.reset();
                submitButton.querySelector('span').textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
}

/**
 * Shows a notification message
 * @param {string} message - The message to display
 * @param {string} type - The type of notification ('success' or 'error')
 */
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 2rem;
                padding: 1rem 2rem;
                background: var(--bg-card);
                border: 1px solid var(--primary-color);
                border-radius: 5px;
                color: var(--text-primary);
                z-index: 10000;
                animation: slideIn 0.3s ease;
                box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
            }
            .notification-success {
                border-color: var(--primary-color);
            }
            .notification-error {
                border-color: var(--accent-color);
            }
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== KEYBOARD NAVIGATION =====
/**
 * Adds keyboard navigation support for accessibility
 */
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    }
    
    // Arrow keys for section navigation (when not in input fields)
    if (!['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        const sections = Array.from(document.querySelectorAll('.section'));
        const currentSection = sections.find(section => section.classList.contains('active'));
        
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const currentIndex = sections.indexOf(currentSection);
            let nextIndex;
            
            if (e.key === 'ArrowDown') {
                nextIndex = currentIndex < sections.length - 1 ? currentIndex + 1 : 0;
            } else {
                nextIndex = currentIndex > 0 ? currentIndex - 1 : sections.length - 1;
            }
            
            const nextSection = sections[nextIndex];
            if (nextSection) {
                switchSection(nextSection.getAttribute('id'));
            }
        }
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
/**
 * Throttle function for scroll events
 * @param {Function} func - Function to throttle
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, wait) {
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

// Apply throttling to scroll events
const throttledScrollHandler = throttle(() => {
    updateActiveNavOnScroll();
}, 100);

window.addEventListener('scroll', throttledScrollHandler);

// ===== UTILITY FUNCTIONS =====
/**
 * Debounce function for resize events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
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

// Handle window resize
window.addEventListener('resize', debounce(() => {
    // Recalculate any size-dependent features
    initSkillBars();
}, 250));

// ===== CONSOLE MESSAGE =====
// Fun easter egg for developers
console.log('%c👋 Hello Developer!', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
console.log('%cInterested in the code? Check out the well-commented source files!', 'color: #7b2cbf; font-size: 12px;');
console.log('%cThis portfolio was built with vanilla JavaScript, CSS, and HTML.', 'color: #6b7a8f; font-size: 11px;');

