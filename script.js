// Enhanced Interactive Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive components
    initializeTheme();
    initializeNavigation();
    initializePageTransitions();
    initializeProjectsFilter();
    initializeContactForm();
    initializeScrollTop();
    initializeCVDownload();
    initializeLoadingSpinner();
    initializeInteractiveElements();
    initializeAnimations();
    initializeTypewriterEffect();
    initializeParticleEffect();
    initializeSkillBars();
    initializeImageZoom();
    initializeBackToTop();
    updateCopyrightYear();
    
    // Hide loading spinner after page loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            document.getElementById('loading-spinner').classList.add('hidden');
            initializeScrollAnimations();
        }, 800);
    });
});

// Enhanced Theme Management with Smooth Transitions
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme, themeIcon);
    
    // Smooth theme toggle with transition
    themeToggle.addEventListener('click', function() {
        // Add transition class for smooth theme change
        document.body.classList.add('theme-transition');
        
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        setTimeout(() => {
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
            updateThemeIcon(newTheme, themeIcon);
            
            // Remove transition class after change
            setTimeout(() => {
                document.body.classList.remove('theme-transition');
            }, 300);
        }, 50);
    });
}

function updateThemeIcon(theme, iconElement) {
    if (theme === 'dark') {
        iconElement.classList.remove('fa-sun');
        iconElement.classList.add('fa-moon');
    } else {
        iconElement.classList.remove('fa-moon');
        iconElement.classList.add('fa-sun');
    }
}

// Enhanced Navigation with Smooth Effects
function initializeNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle with animation
    mobileToggle.addEventListener('click', function() {
        const isOpening = !navMenu.classList.contains('active');
        
        navMenu.classList.toggle('active');
        mobileToggle.querySelector('i').classList.toggle('fa-bars');
        mobileToggle.querySelector('i').classList.toggle('fa-times');
        
        // Add animation class
        if (isOpening) {
            navMenu.classList.add('menu-opening');
            setTimeout(() => navMenu.classList.remove('menu-opening'), 500);
        }
    });
    
    // Enhanced nav link interactions
    navLinks.forEach(link => {
        // Hover effect
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Click with ripple effect
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                // Create ripple effect
                const ripple = document.createElement('span');
                ripple.classList.add('ripple-effect');
                this.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => ripple.remove(), 600);
                
                // Close mobile menu
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').classList.add('fa-bars');
                mobileToggle.querySelector('i').classList.remove('fa-times');
                
                // Update active nav link
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-menu') && !e.target.closest('.mobile-toggle')) {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.add('fa-bars');
            mobileToggle.querySelector('i').classList.remove('fa-times');
        }
    });
}

// Smooth Page Transitions
function initializePageTransitions() {
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetPage = this.getAttribute('data-page');
                const targetSection = document.getElementById(targetPage);
                
                // Add fade transition
                pages.forEach(page => {
                    page.style.opacity = '0';
                    page.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        page.classList.remove('active');
                        page.style.opacity = '';
                        page.style.transform = '';
                    }, 300);
                });
                
                setTimeout(() => {
                    targetSection.classList.add('active');
                    targetSection.style.opacity = '0';
                    targetSection.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        targetSection.style.opacity = '1';
                        targetSection.style.transform = 'translateY(0)';
                    }, 50);
                    
                    // Scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 300);
            }
        });
    });
}

// Enhanced Projects Filter with Animation
function initializeProjectsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        // Add hover effects
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('click', function() {
            // Update active filter button with animation
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.transform = 'scale(1)';
            });
            this.classList.add('active');
            this.style.transform = 'scale(1.05)';
            
            const filterValue = this.getAttribute('data-filter');
            
            // Animate project filtering
            projectCards.forEach((card, index) => {
                const shouldShow = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
                
                if (shouldShow) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    }, index * 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8) translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Add hover effects to project cards
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });
}

// Enhanced Contact Form with Real-time Validation
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');
    
    if (!contactForm) return;
    
    // Real-time validation with visual feedback
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
            validateField(this);
        });
        
        // Real-time validation while typing
        input.addEventListener('input', function() {
            clearFieldError(this);
            if (this.value) {
                validateField(this);
            }
        });
        
        // Add character counters for textareas
        if (input.tagName === 'TEXTAREA') {
            const charCount = document.createElement('div');
            charCount.className = 'char-count';
            charCount.textContent = `0/${input.getAttribute('maxlength')}`;
            input.parentElement.appendChild(charCount);
            
            input.addEventListener('input', function() {
                const currentLength = this.value.length;
                const maxLength = this.getAttribute('maxlength');
                charCount.textContent = `${currentLength}/${maxLength}`;
                
                if (currentLength > maxLength * 0.8) {
                    charCount.style.color = '#ff6b6b';
                } else {
                    charCount.style.color = 'var(--text-secondary)';
                }
            });
        }
    });
    
    // Enhanced form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            // Shake animation for invalid form
            contactForm.classList.add('shake');
            setTimeout(() => contactForm.classList.remove('shake'), 500);
            return;
        }
        
        // Check honeypot field
        const honeypot = document.getElementById('website');
        if (honeypot.value !== '') {
            showFormStatus('Please try again.', 'error');
            return;
        }
        
        // Enhanced loading state
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Message...';
        
        // Simulate form submission with progress
        simulateFormSubmission()
            .then(() => {
                showFormStatus('🎉 Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
                
                // Reset character counters
                document.querySelectorAll('.char-count').forEach(counter => {
                    counter.textContent = `0/${counter.parentElement.querySelector('textarea').getAttribute('maxlength')}`;
                    counter.style.color = 'var(--text-secondary)';
                });
            })
            .catch(() => {
                showFormStatus('❌ Sorry, there was an error sending your message. Please try again.', 'error');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            });
    });
}

// Simulate form submission with progress
function simulateFormSubmission() {
    return new Promise((resolve, reject) => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 20;
            if (progress >= 100) {
                clearInterval(interval);
                // 90% success rate for simulation
                Math.random() > 0.1 ? resolve() : reject();
            }
        }, 200);
    });
}

function validateForm() {
    const fields = ['name', 'email', 'subject', 'message'];
    let isValid = true;
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const errorElement = document.getElementById(`${field.id}-error`);
    
    clearFieldError(field);
    
    if (field.hasAttribute('required') && value === '') {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
    }
    
    if (field.hasAttribute('minlength')) {
        const minLength = parseInt(field.getAttribute('minlength'));
        if (value.length < minLength) {
            showFieldError(field, `Must be at least ${minLength} characters`);
            return false;
        }
    }
    
    return true;
}

function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.id}-error`);
    field.style.borderColor = '#ff6b6b';
    field.parentElement.classList.add('error');
    errorElement.textContent = message;
    errorElement.style.opacity = '1';
}

function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    field.style.borderColor = '';
    field.parentElement.classList.remove('error');
    errorElement.style.opacity = '0';
}

function showFormStatus(message, type) {
    const formStatus = document.getElementById('form-status');
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.style.opacity = '1';
    
    setTimeout(() => {
        formStatus.style.opacity = '0';
        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form-status';
        }, 300);
    }, 5000);
}

// Enhanced CV Download with Progress
function initializeCVDownload() {
    const downloadBtn = document.getElementById('download-cv');
    
    downloadBtn.addEventListener('click', function() {
        const originalText = downloadBtn.innerHTML;
        
        // Show download progress
        downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing Download...';
        downloadBtn.disabled = true;
        
        // Simulate download preparation
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = 'cv.pdf';
            link.download = 'Jacob_Joseph_Erishlo_CV.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Success feedback
            downloadBtn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
            downloadBtn.style.background = '#2ecc71';
            
            setTimeout(() => {
                downloadBtn.innerHTML = originalText;
                downloadBtn.disabled = false;
                downloadBtn.style.background = '';
                showFormStatus('✅ CV downloaded successfully!', 'success');
            }, 2000);
        }, 1500);
    });
}

// Enhanced Scroll to Top with Progress Indicator
function initializeScrollTop() {
    const scrollButton = document.getElementById('scroll-top');
    const progressCircle = document.createElement('div');
    progressCircle.className = 'scroll-progress';
    scrollButton.appendChild(progressCircle);
    
    window.addEventListener('scroll', function() {
        const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        
        if (window.scrollY > 300) {
            scrollButton.classList.add('visible');
            progressCircle.style.background = `conic-gradient(var(--primary-color) ${scrollPercent}%, transparent 0%)`;
        } else {
            scrollButton.classList.remove('visible');
        }
    });
    
    scrollButton.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Initialize Interactive Elements
function initializeInteractiveElements() {
    // Add ripple effect to all buttons
    document.addEventListener('click', function(e) {
        if (e.target.matches('.btn, .card, .service-card, .project-card')) {
            const btn = e.target;
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            btn.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        }
    });
    
    // Add hover sounds (optional)
    const interactiveElements = document.querySelectorAll('.btn, .card, .nav-link');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            // You could add subtle sound effects here
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
}

// Initialize Animations
function initializeAnimations() {
    // Add intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.card, .service-card, .project-card, .skill').forEach(el => {
        observer.observe(el);
    });
}

// Typewriter Effect for Hero Section
function initializeTypewriterEffect() {
    const heroText = document.querySelector('.hero-title');
    if (!heroText) return;
    
    const text = heroText.innerHTML;
    heroText.innerHTML = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroText.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing after a delay
    setTimeout(typeWriter, 1000);
}

// Particle Effect Background
function initializeParticleEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const canvas = document.createElement('canvas');
    canvas.className = 'particles-background';
    hero.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    }
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }
        
        draw() {
            ctx.fillStyle = `rgba(100, 255, 218, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    resizeCanvas();
    initParticles();
    animateParticles();
    
    window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
    });
}

// Animated Skill Bars
function initializeSkillBars() {
    const skills = document.querySelectorAll('.skill');
    
    skills.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) translateY(-2px)';
            this.style.boxShadow = '0 8px 20px rgba(100, 255, 218, 0.3)';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.boxShadow = '';
        });
    });
}

// Image Zoom Effect
function initializeImageZoom() {
    const images = document.querySelectorAll('.about-image img, .project-image');
    
    images.forEach(img => {
        img.addEventListener('click', function() {
            this.classList.toggle('zoomed');
        });
    });
}

// Enhanced Back to Top
function initializeBackToTop() {
    const backToTop = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const viewportHeight = window.innerHeight;
        
        if (scrolled > viewportHeight) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

// Scroll Animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .project-card, .contact-method');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Loading Spinner
function initializeLoadingSpinner() {
    // Enhanced loading animation
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
        spinner.innerHTML = `
            <div class="spinner-container">
                <div class="spinner-orbital">
                    <div class="spinner-circle"></div>
                    <div class="spinner-circle"></div>
                    <div class="spinner-circle"></div>
                </div>
                <p>Loading Portfolio...</p>
            </div>
        `;
    }
}

// Update Copyright Year
function updateCopyrightYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
// Font Awesome Fallback Solution
function initializeIconsFallback() {
    // Check if Font Awesome loaded properly
    const styleSheets = Array.from(document.styleSheets);
    const hasFontAwesome = styleSheets.some(sheet => {
        try {
            return sheet.href && sheet.href.includes('font-awesome');
        } catch (e) {
            return false;
        }
    });

    if (!hasFontAwesome) {
        console.warn('Font Awesome not loaded, using fallback');
        loadFontAwesomeFallback();
    }
}

function loadFontAwesomeFallback() {
    // Create a new link to load Font Awesome
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    link.integrity = 'sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==';
    link.crossOrigin = 'anonymous';
    link.referrerPolicy = 'no-referrer';
    
    document.head.appendChild(link);
}

// Add this to your DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
    initializeIconsFallback();
    // ... rest of your initialization code
});