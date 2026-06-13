document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // CONSTANTS & CONFIGURATIONS
    // ==========================================================================
    const WHATSAPP_NUMBER = '6285732930058'; // AripGypsum Plafon WhatsApp Number (Format: 62...)

    // ==========================================================================
    // STICKY HEADER / NAVBAR EFFECT
    // ==========================================================================
    const header = document.getElementById('main-header');
    
    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Run once on load in case page was refreshed while scrolled down

    // ==========================================================================
    // MOBILE NAV DRAWER TOGGLE
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        // Prevent body scrolling when mobile menu is open
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when links are clicked (useful for single page navigation)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });

    // Close menu if user clicks outside of it
    document.addEventListener('click', (event) => {
        const isClickInsideMenu = navMenu.contains(event.target);
        const isClickOnToggle = mobileToggle.contains(event.target);
        
        if (navMenu.classList.contains('open') && !isClickInsideMenu && !isClickOnToggle) {
            toggleMobileMenu();
        }
    });

    // ==========================================================================
    // ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');

    const highlightNavLink = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // offset for sticky header
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNavLink);

    // ==========================================================================
    // PORTFOLIO FILTER LOGIC
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || itemCategory === filterValue) {
                    // Show item
                    item.classList.remove('hidden');
                    // Small delay to trigger smooth CSS transitions
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Hide item
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    // Hide completely after opacity transition finishes
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300); // matches var(--transition-normal)
                }
            });
        });
    });

    // ==========================================================================
    // SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Once revealed, we don't need to observe it anymore
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // trigger when 15% of the element is visible
            rootMargin: '0px 0px -50px 0px' // adjust slightly so trigger occurs before fully scrolling in
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for browsers that don't support Intersection Observer
        revealElements.forEach(element => {
            element.classList.add('revealed');
        });
    }

    // ==========================================================================
    // CONTACT FORM REDIRECT TO WHATSAPP
    // ==========================================================================
    const contactForm = document.getElementById('quick-contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const service = document.getElementById('form-service').value;
            const message = document.getElementById('form-message').value.trim();
            
            // Basic validation
            if (!name || !phone || !service || !message) {
                alert('Silakan lengkapi semua field formulir.');
                return;
            }
            
            // Format WhatsApp Message (Markdown style)
            const textTemplate = 
`Halo Aripgypsum Plafon! 

Saya ingin berkonsultasi mengenai pemasangan plafon. Berikut detail data saya:
*Nama:* ${name}
*No. WhatsApp:* ${phone}
*Layanan yang Diminati:* Plafon ${service}

*Deskripsi Proyek / Pertanyaan:*
${message}

Mohon info dan jadwal tindak lanjutnya. Terima kasih!`;

            // Encode message for URI
            const encodedText = encodeURIComponent(textTemplate);
            
            // Construct WA Direct Chat URL
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
            
            // Open WA Chat in a new window/tab
            window.open(whatsappUrl, '_blank');
            
            // Optional: reset form after sending
            contactForm.reset();
        });
    }

    // ==========================================================================
    // SMOOTH SCROLL ACCORDING TO HEADER OFFSET
    // ==========================================================================
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
