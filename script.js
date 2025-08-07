AOS.init({
  duration: 1000,
  once: true
});

// Testimonials: Vertical Scroll
let index = 0;
const testimonials = document.querySelectorAll('.testimonial');
function showNextTestimonial() {
  testimonials[index].classList.remove('active');
  index = (index + 1) % testimonials.length;
  testimonials[index].classList.add('active');
}
setInterval(showNextTestimonial, 3000);

// Hamburger Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Back to Top
const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Optional: handle subscribe form submission
document.querySelector(".subscribe-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for subscribing!");
});
