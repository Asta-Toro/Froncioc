// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            // If it's an internal page link (not starting with http), handle it
            if (!targetId.startsWith('http') && targetId.includes('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Fade-in animation on scroll
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOnScroll = function() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    };
    
    // Check on load and scroll
    window.addEventListener('load', fadeInOnScroll);
    window.addEventListener('scroll', fadeInOnScroll);
    
    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Booking Form Handling (if exists on page)
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            
            // Format date for display
            const formattedDate = new Date(date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Show confirmation message
            const messageDiv = document.getElementById('reservationMessage');
            messageDiv.innerHTML = `
                <div class="alert alert-success" role="alert">
                    <h4 class="alert-heading">Reservation Confirmed!</h4>
                    <p>Thank you, ${name}. Your table for ${guests} ${guests === '1' ? 'person' : 'people'} is reserved for ${formattedDate} at ${time}.</p>
                    <p>We look forward to serving you at Froncioc!</p>
                    <p class="mb-0"><small>A confirmation email has been sent to your email address.</small></p>
                </div>
            `;
            
            // Reset form
            this.reset();
            
            // Scroll to message
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Set default date to tomorrow
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            document.getElementById('date').value = tomorrow.toISOString().split('T')[0];
        });
        
        // Set minimum date for reservation to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').setAttribute('min', today);
        
        // Initialize current date as tomorrow for better UX
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('date').value = tomorrow.toISOString().split('T')[0];
    }
    
    // Contact Form Handling (if exists on page)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('contactName').value;
            
            // Show confirmation message
            const messageDiv = document.getElementById('contactMessageStatus') || document.getElementById('contactMessage');
            if (messageDiv) {
                messageDiv.innerHTML = `
                    <div class="alert alert-success" role="alert">
                        <h4 class="alert-heading">Message Sent!</h4>
                        <p>Thank you, ${name}. Your message has been sent successfully.</p>
                        <p>We will respond to your inquiry within 24 hours.</p>
                    </div>
                `;
            }
            
            // Reset form
            this.reset();
        });
    }
    
    // Newsletter Form Handling (if exists on page)
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            
            // Show confirmation (in a real app, this would be an AJAX request)
            alert(`Thank you for subscribing with ${emailInput.value}! You'll receive our newsletter soon.`);
            
            // Reset form
            emailInput.value = '';
        });
    }
    
    // Menu Filtering (if on menu page)
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length > 0) {
        const menuCategories = document.querySelectorAll('.menu-category');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Show/hide menu categories based on filter
                menuCategories.forEach(category => {
                    if (filterValue === 'all' || category.id === filterValue) {
                        category.style.display = 'block';
                        
                        // Smooth scroll to category
                        if (filterValue !== 'all') {
                            setTimeout(() => {
                                const offset = 120; // Account for fixed navbar
                                const elementPosition = category.getBoundingClientRect().top;
                                const offsetPosition = elementPosition + window.pageYOffset - offset;
                                
                                window.scrollTo({
                                    top: offsetPosition,
                                    behavior: 'smooth'
                                });
                            }, 300);
                        }
                    } else {
                        category.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Download Menu Button (if exists)
    const downloadMenuBtn = document.getElementById('downloadMenuBtn');
    if (downloadMenuBtn) {
        downloadMenuBtn.addEventListener('click', function() {
            // In a real implementation, this would trigger a file download
            // For this demo, we'll show an alert
            alert('Thank you for your interest! The menu PDF will begin downloading shortly.\n\nIn a real implementation, this would trigger a file download.');
        });
    }
    
    // Highlight menu items on hover
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.borderBottomColor = 'var(--primary-color)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.borderBottomColor = '#ddd';
        });
    });
    
    // Initialize any Bootstrap components that need it
    // Bootstrap 5 automatically initializes data-bs-* components
    // This is just a placeholder for any additional initialization
    
    // Set up accordion toggle if exists
    const accordionButtons = document.querySelectorAll('.accordion-button');
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('collapsed');
        });
    });
});