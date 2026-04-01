// // Select the navbar toggle button and the navbar links
// const navbarToggle = document.getElementById('navbar-toggle');
// const navbarLinks = document.getElementById('navbar-links');

// // Add event listener for the toggle button
// navbarToggle.addEventListener('click', () => {
//     navbarLinks.classList.toggle('active');
// });
// let currentIndex = 0;
// const slides = document.querySelectorAll('.slide');
// const totalSlides = slides.length;
// const slider = document.getElementById('slider');

// // Show the slide at the current index
// function showSlide(index) {
//     // Ensure the index is within range
//     if (index >= totalSlides) {
//         currentIndex = 0;
//     } else if (index < 0) {
//         currentIndex = totalSlides - 1;
//     }

//     // Update the transform property to slide images
//     slider.style.transform = `translateX(-${currentIndex * 100}%)`;
// }

// // Next slide
// document.getElementById('next').addEventListener('click', () => {
//     currentIndex++;
//     showSlide(currentIndex);
// });

// // Previous slide
// document.getElementById('prev').addEventListener('click', () => {
//     currentIndex--;
//     showSlide(currentIndex);
// });

// // Auto-slide every 3 seconds
// setInterval(() => {
//     currentIndex++;
//     showSlide(currentIndex);
// }, 3000);

// // Initial slide
// showSlide(currentIndex);
