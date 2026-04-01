document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Reveal Animation (Fade-in on scroll)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, observerOptions);

    // Apply to all elements that should reveal
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 2. Stats Counter Logic
    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statSpan = entry.target.querySelector('.stat-number');
                const target = parseInt(statSpan.getAttribute('data-target'));
                const suffix = statSpan.getAttribute('data-suffix');
                countUp(statSpan, target, suffix);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-item').forEach(el => statObserver.observe(el));

    function countUp(element, target, suffix) {
        let count = 0;
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16);

        const update = () => {
            count += increment;
            if (count < target) {
                element.innerText = Math.ceil(count);
                requestAnimationFrame(update);
            } else {
                element.innerText = target + suffix;
            }
        };
        update();
    }
});