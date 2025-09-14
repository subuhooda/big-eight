    
    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menuEl');
    const navbar = document.getElementById('navbarEl');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('mobile');
        navMenu.classList.toggle('active');
    });

    // dropdownEl functionality - Hover for desktop, click for mobile
    document.querySelectorAll('.dropdownEl-toggleEl').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const dropdownEl = toggle.parentElement;
            const isMobile = navMenu.classList.contains('mobile');
            
            if (isMobile) {
                // Close all other dropdownEls
                document.querySelectorAll('.dropdownEl').forEach(dd => {
                    if (dd !== dropdownEl) {
                        dd.classList.remove('active');
                    }
                });
                
                // Toggle current dropdownEl
                dropdownEl.classList.toggle('active');
            }
            // Desktop dropdownEls work on hover, no click needed
        });
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-linkEl:not(.dropdownEl-toggleEl)').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('mobile');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile dropdownEls when clicking on dropdownEl links
    document.querySelectorAll('.dropdownEl-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('mobile');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 0) {
            navbar.classList.add('scrolled');
            
        } else {
            navbar.classList.remove('scrolled');
           
        }
    });

    // Active link highlighting
    document.querySelectorAll('.nav-linkEl:not(.dropdownEl-toggleEl)').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            document.querySelectorAll('.nav-linkEl').forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Smooth scroll to section (if sections exist)
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // dropdownEl link highlighting
    document.querySelectorAll('.dropdownEl-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            document.querySelectorAll('.nav-linkEl').forEach(l => l.classList.remove('active'));
            
            // Add active class to parent dropdownEl toggle
            const parentToggle = link.closest('.dropdownEl').querySelector('.dropdownEl-toggleEl');
            parentToggle.classList.add('active');
            
            // Smooth scroll to section (if sections exist)
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('mobile');
            navMenu.classList.remove('active');
            
            // Also close all dropdownEls when clicking outside
            document.querySelectorAll('.dropdownEl').forEach(dropdownEl => {
                dropdownEl.classList.remove('active');
            });
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('mobile');
            navMenu.classList.remove('active');
        }
    });

