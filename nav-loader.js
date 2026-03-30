document.addEventListener("DOMContentLoaded", function() {
    // 1. Identify where the navbar should be injected
    const navbarPlaceholder = document.getElementById('navbar-placeholder') || document.querySelector('.navbar');
    
    if (navbarPlaceholder) {
        fetch('nav.html')
            .then(response => {
                if (!response.ok) throw new Error("Could not find nav.html");
                return response.text();
            })
            .then(data => {
                // 2. Inject the HTML into the page
                navbarPlaceholder.innerHTML = data;
                console.log("Navbar loaded successfully.");

                // 3. Initialize all navigation logic (click events, animations, shrinking)
                initNavigation(); 
            })
            .catch(error => console.error("Navbar Error:", error));
    }
});

/**
 * Attaches click listeners to the mobile menu components.
 * Handles the 'X' animation, vertical slide-out, and horizontal navbar shrink.
 */
function initNavigation() {
    // Select elements (supports both ID and Class selectors)
    const hamburger = document.querySelector("#hamburger") || document.querySelector(".hamburger");
    const navMenu = document.querySelector("#nav-menu") || document.querySelector(".nav-menu");
    // Select the main navbar container for the horizontal shrink effect
    const navbar = document.querySelector(".navbar") || document.getElementById("navbar-placeholder");

    if (hamburger && navMenu && navbar) {
        hamburger.addEventListener("click", function() {
            console.log("Navigation Toggled!"); 
            
            // Toggle 'X' animation on hamburger
            hamburger.classList.toggle("active");
            
            // Toggle vertical menu visibility
            navMenu.classList.toggle("active");
            
            // NEW: Toggle the horizontal shrink class on the black bar
            navbar.classList.toggle("navbar-active");
        });

        // Close the menu automatically when a link is clicked
        const navLinks = document.querySelectorAll(".nav-menu li a");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
                navbar.classList.remove("navbar-active");
            });
        });
    } else {
        console.error("Navigation elements missing. Ensure IDs/Classes in nav.html match selectors.");
    }
}