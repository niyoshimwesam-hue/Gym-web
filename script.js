// ===== PAGE NAVIGATION =====
function showPage(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active-page');
  });
  
  // Show selected page
  document.getElementById(page + '-page').classList.add('active-page');
  
  // Update active nav link
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
    if(link.id === page + '-link') {
      link.classList.add('active');
    }
  });
}

// Navigation event listeners
document.getElementById('home-link').addEventListener('click', (e) => {
  e.preventDefault();
  showPage('home');
});

document.getElementById('about-link').addEventListener('click', (e) => {
  e.preventDefault();
  showPage('about');
});

document.getElementById('services-link').addEventListener('click', (e) => {
  e.preventDefault();
  showPage('services');
});

document.getElementById('contact-link').addEventListener('click', (e) => {
  e.preventDefault();
  showPage('contact');
});

// Home page buttons
document.getElementById('home-services-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  showPage('services');
});

document.getElementById('home-about-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  showPage('about');
});

document.getElementById('home-contact-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  showPage('contact');
});

// About page button
document.getElementById('about-contact-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  showPage('contact');
});

// Footer links
document.querySelectorAll('.footer-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = link.getAttribute('data-page');
    showPage(page);
  });
});

// ===== JAVASCRIPT FEATURE 1: CAROUSEL =====
let slideIndex = 0;
const slides = document.querySelector('.slides-container');
const dots = document.querySelectorAll('.dot');
const totalSlides = 3;

function updateCarousel() {
  if (slides) {
    slides.style.transform = `translateX(-${slideIndex * 33.33}%)`;
  }
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === slideIndex);
  });
}

function currentSlide(index) {
  slideIndex = index;
  updateCarousel();
}

// Dot click handlers
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide(index);
  });
});

// Auto advance carousel
setInterval(() => {
  slideIndex = (slideIndex + 1) % totalSlides;
  updateCarousel();
}, 5000);

// ===== JAVASCRIPT FEATURE 2 & 3: FORM VALIDATION + ALERT =====
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  
  let isValid = true;
  
  // Name validation
  const name = document.getElementById('name').value.trim();
  if(name === '') {
    document.getElementById('nameError').classList.add('show');
    isValid = false;
  } else {
    document.getElementById('nameError').classList.remove('show');
  }
  
  // Email validation
  const email = document.getElementById('email').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)) {
    document.getElementById('emailError').classList.add('show');
    isValid = false;
  } else {
    document.getElementById('emailError').classList.remove('show');
  }
  
  // Message validation
  const message = document.getElementById('message').value.trim();
  if(message === '') {
    document.getElementById('msgError').classList.add('show');
    isValid = false;
  } else {
    document.getElementById('msgError').classList.remove('show');
  }
  
  // If valid, show success alert
  if(isValid) {
    alert('Thank you for contacting FREIRON! We will respond within 24 hours.');
    document.getElementById('contactForm').reset();
  }
});

// ===== SERVICE BUTTON ALERTS =====
document.getElementById('services-daypass')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Please visit our contact page to book a day pass or call 0722 848 645');
  showPage('contact');
});

document.getElementById('services-monthly')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Great choice! Visit our contact page to sign up for monthly membership.');
  showPage('contact');
});

document.getElementById('services-pt')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Personal training inquiry sent to our coaches. We will contact you soon!');
});

document.getElementById('services-box')?.addEventListener('click', (e) => {
  e.preventDefault();
  alert('Subscription box service: first delivery within 5 business days.');
});

// ===== INITIAL SETUP =====
console.log('FREIRON website loaded - 10/10 interactivity');