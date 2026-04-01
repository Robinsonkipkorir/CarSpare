// footer-loader.js
document.addEventListener("DOMContentLoaded", function() {
    const footerHTML = `
    <footer class="footer">
        <div class="footer-content">
            <div class="footer-section">
                <h3>Car & General</h3>
                <p>East Africa's leading supplier of high-quality power, automotive, and industrial engineering solutions.</p>
            </div>

            <div class="footer-section">
                <h4>Quick Links</h4>
                <ul class="footer-links">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="services.html">Services</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h4>Find Us</h4>
                <p>Headquarters: Eldoret, Kenya</p>
                <p>Email: info@cargeneral.com</p>
                <p>Phone: +254 000 000 000</p>
            </div>
        </div>
        
        <div class="footer-bottom">
            &copy; 2026 Car & General Spare Parts. All rights reserved.
        </div>
    </footer>
    `;

    const placeholder = document.getElementById("footer-placeholder");
    if (placeholder) {
        placeholder.innerHTML = footerHTML;
    }
});