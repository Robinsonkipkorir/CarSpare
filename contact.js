document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll-Triggered Reveal Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 2. Form Submission with Error Handling
    const form = document.getElementById('contact-form');
    
    // Only run if the form actually exists on the page
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            
            // UI Feedback: Loading State
            btn.textContent = "Processing...";
            btn.style.opacity = "0.7";
            btn.disabled = true;
            
            // Mock API Response
            setTimeout(() => {
                btn.textContent = "Request Received Successfully";
                btn.style.background = "#22c55e"; // Success Green
                form.reset();
                
                // Reset button to original state after 3 seconds
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = ""; // Reverts to CSS default
                    btn.style.opacity = "1";
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
});