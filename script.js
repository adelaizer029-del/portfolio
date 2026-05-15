// ===== MOBILE MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      navLinks.classList.remove('active');
    });
  });
});

// ===== SMOOTH SCROLLING for navbar links =====
document.querySelectorAll('nav a').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== ANIMATED STATS COUNTER =====
let statsAnimated = false;

function animateStats() {
  const stats = document.querySelectorAll('.stat-item h2');
  
  stats.forEach(stat => {
    const target = parseInt(stat.textContent);
    let current = 0;
    const increment = target / 30;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = stat.textContent; // Keep original text with "+"
        clearInterval(timer);
      } else {
        const numValue = parseInt(current);
        const unit = stat.textContent.replace(/[0-9]/g, '');
        stat.textContent = numValue + unit;
      }
    }, 30);
  });
}

window.addEventListener('scroll', function() {
  if (!statsAnimated) {
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
      const rect = statsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        statsAnimated = true;
        animateStats();
      }
    }
  }
});

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', function(e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== CONTACT FORM SUBMISSION =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const form = this;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  
  // Show success message
  submitBtn.textContent = 'Message Sent! ✓';
  submitBtn.style.backgroundColor = '#1da851';
  
  // Reset form
  form.reset();
  
  // Reset button after 3 seconds
  setTimeout(function() {
    submitBtn.textContent = originalText;
    submitBtn.style.backgroundColor = '';
  }, 3000);
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe service cards and other elements
document.querySelectorAll('.service-card, .why-item, .contact-item').forEach(el => {
  observer.observe(el);
});

// ===== SMOOTH PAGE LOAD =====
window.addEventListener('load', function() {
  document.body.style.opacity = '1';
});

// ===== ACTIVE NAV LINK ON SCROLL =====
window.addEventListener('scroll', function() {
  const sections = document.querySelectorAll('div[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// ===== LAZY LOAD IMAGES =====
if ('IntersectionObserver' in window) {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    observer.observe(img);
  });
}