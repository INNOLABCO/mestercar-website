// ===============================
// MESTER CAR - JAVASCRIPT
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVIGATION SCROLL EFFECT =====
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });

    // ===== SMOOTH SCROLL FOR NAVIGATION =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav link
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                    });
                    this.classList.add('active');
                }
            }
        });
    });

    // ===== MOBILE MENU TOGGLE =====
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // ===== VEHICLE FILTER TABS =====
    const tabButtons = document.querySelectorAll('.tab-btn');
    const vehicleCards = document.querySelectorAll('.vehicle-card');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter vehicles with animation
            vehicleCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ===== SET DEFAULT DATES FOR SEARCH BOX =====
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };
    
    const pickupDateInput = document.getElementById('pickupDate');
    const returnDateInput = document.getElementById('returnDate');
    
    if (pickupDateInput && returnDateInput) {
        pickupDateInput.value = formatDate(today);
        pickupDateInput.min = formatDate(today);
        
        returnDateInput.value = formatDate(tomorrow);
        returnDateInput.min = formatDate(tomorrow);
        
        // Update return date minimum when pickup date changes
        pickupDateInput.addEventListener('change', () => {
            const selectedDate = new Date(pickupDateInput.value);
            const nextDay = new Date(selectedDate);
            nextDay.setDate(nextDay.getDate() + 1);
            
            returnDateInput.min = formatDate(nextDay);
            
            // Update return date if it's before the new minimum
            if (new Date(returnDateInput.value) <= selectedDate) {
                returnDateInput.value = formatDate(nextDay);
            }
        });
    }

    // ===== RENT NOW BUTTON FUNCTIONALITY =====
    const rentButtons = document.querySelectorAll('.btn-rent');
    
    rentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const vehicleCard = this.closest('.vehicle-card');
            const vehicleName = vehicleCard.querySelector('h3').textContent;
            const vehiclePrice = vehicleCard.querySelector('.price-amount').textContent;
            
            // WhatsApp message
            const message = `Hello! I'm interested in renting the ${vehicleName} at ${vehiclePrice}/day. Can you provide more details?`;
            const whatsappURL = `https://wa.me/212662186949?text=${encodeURIComponent(message)}`;
            
            window.open(whatsappURL, '_blank');
        });
    });

    // ===== SEARCH BUTTON FUNCTIONALITY =====
    const searchButton = document.querySelector('.btn-search');
    
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const pickupLocation = document.querySelector('.search-field select').value;
            const pickupDate = document.getElementById('pickupDate').value;
            const returnDate = document.getElementById('returnDate').value;
            
            // Scroll to vehicles section
            const vehiclesSection = document.getElementById('vehicles');
            if (vehiclesSection) {
                vehiclesSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Optional: Send data to WhatsApp
            const message = `I want to rent a car:\nPickup: ${pickupLocation}\nFrom: ${pickupDate}\nTo: ${returnDate}`;
            console.log(message);
        });
    }

    // ===== CONTACT FORM SUBMISSION =====
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const phone = contactForm.querySelector('input[type="tel"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Create WhatsApp message
            const whatsappMessage = `New Contact Form Submission:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;
            const whatsappURL = `https://wa.me/212662186949?text=${encodeURIComponent(whatsappMessage)}`;
            
            // Open WhatsApp
            window.open(whatsappURL, '_blank');
            
            // Reset form
            contactForm.reset();
            
            // Show success message
            alert('Thank you! Your message has been sent. We will contact you soon.');
        });
    }

    // ===== CTA BUTTONS =====
    document.querySelectorAll('.btn-primary-large, .btn-primary').forEach(button => {
        if (button.textContent.includes('Book') || button.textContent.includes('Get Started')) {
            button.addEventListener('click', function(e) {
                if (!this.getAttribute('href')) {
                    e.preventDefault();
                    const vehiclesSection = document.getElementById('vehicles');
                    if (vehiclesSection) {
                        vehiclesSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        }
        
        if (button.textContent.includes('Contact')) {
            button.addEventListener('click', function(e) {
                if (!this.getAttribute('href')) {
                    e.preventDefault();
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                        contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        }
    });

    // ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.feature-card, .vehicle-card, .step-card, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===== UPDATE ACTIVE NAV ON SCROLL =====
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // ===== PREVENT FORM DEFAULT SUBMISSION =====
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!form.getAttribute('action')) {
                e.preventDefault();
            }
        });
    });

    // ===== LOG CONSOLE MESSAGE =====
    console.log('%c🚗 Mester Car Website Loaded Successfully!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cFor support: +212 662 186 949', 'color: #10b981; font-size: 14px;');
});

// ===== UTILITY FUNCTIONS =====

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD'
    }).format(amount);
}

// Calculate rental days
function calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Open WhatsApp with custom message
function openWhatsApp(message) {
    const whatsappURL = `https://wa.me/212662186949?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}
