document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.querySelector('i').classList.toggle('fa-times');
  });

  // Smooth Scrolling for Navigation Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        }
      }
    });
  });

  // Back to Top Button
  const backToTopBtn = document.querySelector('.back-to-top');
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  // Testimonial Slider
  const testimonials = document.querySelectorAll('.testimonial');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  let currentTestimonial = 0;
  
  function showTestimonial(index) {
    testimonials.forEach(testimonial => {
      testimonial.classList.remove('active');
    });
    
    testimonials[index].classList.add('active');
    currentTestimonial = index;
  }
  
  prevBtn.addEventListener('click', function() {
    let newIndex = currentTestimonial - 1;
    if (newIndex < 0) newIndex = testimonials.length - 1;
    showTestimonial(newIndex);
  });
  
  nextBtn.addEventListener('click', function() {
    let newIndex = currentTestimonial + 1;
    if (newIndex >= testimonials.length) newIndex = 0;
    showTestimonial(newIndex);
  });
  
  // Initialize first testimonial
  showTestimonial(0);

  // Animated Stats Counter
  const statBoxes = document.querySelectorAll('.stat-box h3');
  
  function animateStats() {
    statBoxes.forEach(statBox => {
      const target = parseInt(statBox.getAttribute('data-count'));
      const duration = 2000; // Animation duration in ms
      const step = target / (duration / 16); // 16ms per frame
      let current = 0;
      
      const updateCounter = () => {
        current += step;
        if (current < target) {
          statBox.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          statBox.textContent = target + (statBox.getAttribute('data-count').includes('%') ? '%' : '+');
        }
      };
      
      updateCounter();
    });
  }
  
  // Trigger stats animation when section is in view
  const statsSection = document.querySelector('.stats-section');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStats();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  observer.observe(statsSection);

  // Form Submission
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Here you would normally send the form data to a server
      // For now, we'll just show a success message
      alert('Thank you for your message! We will get back to you soon.');
      this.reset();
    });
  }

  // Search Functionality
  const searchBtn = document.querySelector('.search-btn');
  const searchInput = document.querySelector('.search-container input');
  
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function() {
      if (searchInput.value.trim()) {
        alert('Searching for: ' + searchInput.value);
        // In a real implementation, you would redirect to search results
      } else {
        searchInput.focus();
      }
    });
    
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && this.value.trim()) {
        alert('Searching for: ' + this.value);
        // In a real implementation, you would redirect to search results
      }
    });
  }
});
// Mobile menu functionality for learnmore.html
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.querySelector('i').classList.toggle('fa-times');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      mobileMenuBtn.querySelector('i').classList.remove('fa-times');
    }
  });
}