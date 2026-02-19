document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Adjust scroll position to account for fixed navbar
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    document.querySelector('.menu-toggle').innerHTML = '<i class="fas fa-bars"></i>'; // Reset icon
                }
            }
        });
    });

    // Sticky Navigation Bar
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 0) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Optional: Hide/Show navbar on scroll down/up
        // if (window.scrollY > lastScrollY && window.scrollY > 200) { // Scrolling down
        //     navbar.style.transform = 'translateY(-100%)';
        // } else { // Scrolling up
        //     navbar.style.transform = 'translateY(0)';
        // }
        // lastScrollY = window.scrollY;
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            menuToggle.innerHTML = '<i class="fas fa-times"></i>'; // Change to close icon
        } else {
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>'; // Change back to menu icon
        }
    });

    // Simple Form Submission Feedback
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you within 24 hours.');
            this.reset(); // Clear the form
        });
    }

    // Add to Cart functionality (basic placeholder)
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.closest('.product-card').querySelector('h3').textContent;
            let cartCount = parseInt(document.querySelector('.cart-count').textContent);
            cartCount++;
            document.querySelector('.cart-count').textContent = cartCount;
            alert(`${productName} added to cart! Total items: ${cartCount}`);
        });
    });

    // Intersection Observer for fade-in animations on scroll (optional)
    const sections = document.querySelectorAll('.section');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the section is visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('fade-in-section-hidden'); // Initial hidden state
        sectionObserver.observe(section);
    });

    // Adding fade-in animation styles for .fade-in-section-hidden and .fade-in
    // (It's often easier to define these directly in CSS for a static site,
    // but demonstrating JS interaction here).
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in-section-hidden {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .fade-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

});

// Google Map Embed Placeholder (replace with actual embed)
// For a real site, you would get an iframe embed code from Google Maps
// Example:
// <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.284206509619!2d-122.41941578468133!3d37.77492997975932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858087268d870f%3A0xf6a72e90e6b5d98!2sGolden%20Gate%20Bridge!5e0!3m2!1sen!2sus!4v1678881234567!5m2!1sen!2sus" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
// To add a functional Google Map, replace the <p class="map-note"> in index.html with the iframe code.
// No JavaScript is strictly needed if you're using a direct iframe embed.