document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Navigation Toggle (Mobile) ---
    const navbarToggle = document.getElementById('navbar-toggle');
    const navbarLinks = document.getElementById('navbar-links');

    if (navbarToggle && navbarLinks) {
        navbarToggle.addEventListener('click', () => {
            navbarLinks.classList.toggle('active');
            document.body.classList.toggle('menu-open'); // Prevents background scroll
        });

        // Close menu when a link is clicked (Best for Mobile UX)
        navbarLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navbarLinks.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // --- 2. Section B Landing & Navigation Animation ---
    const sectionB = document.querySelector('.B');

    const playHeroAnimation = () => {
        if (!sectionB) return;
        sectionB.classList.remove('animate');
        void sectionB.offsetWidth; // Force reflow to restart transition
        sectionB.classList.add('animate');
    };

    // Initial Trigger on Landing
    playHeroAnimation();

    // Trigger again when clicking 'Home' links to refresh the "Entry" feel
    document.querySelectorAll('a[href="#"], a[href="index.html"]').forEach(link => {
        link.addEventListener('click', (e) => {
            // If it's a simple anchor jump, refresh the animation
            if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
                playHeroAnimation();
            }
        });
    });

    // --- 3. Hero Slider (Hardware Accelerated) ---
    let currentIndex = 0;
    const slider = document.getElementById('slider');
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    function showSlide(index) {
        if (!slider || totalSlides === 0) return;
        currentIndex = (index + totalSlides) % totalSlides;
        
        requestAnimationFrame(() => {
            slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        });
    }

    if (slider && totalSlides > 0) {
        let slideInterval = setInterval(() => showSlide(currentIndex + 1), 5000);

        // Pause auto-slide if user interacts with the slider (Mobile Friendly)
        slider.addEventListener('touchstart', () => clearInterval(slideInterval), {passive: true});
    }

    // --- 4. Scroll Reveal (Performance Throttled) ---
    let isScrolling = false;

    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        const windowHeight = window.innerHeight;
        const elementVisible = 100; 
        
        reveals.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    // Scroll listener with requestAnimationFrame for 60fps performance
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                reveal();
                isScrolling = false;
            });
            isScrolling = true;
        }
    }, {passive: true});

    // Run once on load to catch elements already in view
    reveal();
});