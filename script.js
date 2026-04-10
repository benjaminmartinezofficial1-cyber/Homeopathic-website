// script.js - Navigation, smooth scroll, and testimonials carousel

document.addEventListener('DOMContentLoaded', function () {
  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Testimonials carousel (used on home and testimonials pages)
  const carousel = document.getElementById('testCarousel');
  const dotsContainer = document.getElementById('carouselDots');
  if (carousel && dotsContainer) {
    const slides = carousel.querySelectorAll('.slide');
    let current = 0;

    // Create navigation dots
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.dataset.index = i;
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer.querySelectorAll('.dot');

    function goToSlide(index) {
      carousel.style.transform = `translateX(-${index * 100}%)`;
      dots[current].classList.remove('active');
      dots[index].classList.add('active');
      current = index;
    }

    // Auto‑rotate every 5 seconds
    setInterval(() => {
      const next = (current + 1) % slides.length;
      goToSlide(next);
    }, 5000);
  }
});
