// ============================================
// Menu Mobile Toggle
// ============================================
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Fermer le menu quand on clique sur un lien
  const navItems = navLinks.querySelectorAll('a');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // Fermer le menu en cliquant en dehors
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
    }
  });
}

// ============================================
// Année automatique dans le footer
// ============================================
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ============================================
// Effet de scroll pour la navigation
// ============================================
let lastScrollTop = 0;
const nav = document.querySelector('.nav');

if (nav) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
      nav.style.borderBottom = '1px solid var(--border-color)';
      nav.style.boxShadow = 'var(--shadow)';
      nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
      nav.style.backdropFilter = 'blur(10px)';
      nav.style.position = 'sticky';
      nav.style.top = '0';
      nav.style.zIndex = '100';
    } else {
      nav.style.borderBottom = 'none';
      nav.style.boxShadow = 'none';
      nav.style.backgroundColor = 'transparent';
      nav.style.backdropFilter = 'none';
      nav.style.position = 'relative';
    }
    
    lastScrollTop = scrollTop;
  });
}

// ============================================
// Smooth scroll pour les liens
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const element = document.querySelector(href);
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// Intersection Observer pour animations
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observer les cartes et sections
document.querySelectorAll('.card, .project-card, .timeline-item').forEach(element => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(20px)';
  element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(element);
});

// ============================================
// Validation et soumission de formulaire (si ajouté)
// ============================================
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// ============================================
// Gestion des boutons désactivés
// ============================================
document.querySelectorAll('[aria-disabled="true"]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Cette fonctionnalité n\'est pas encore disponible');
  });
  btn.style.cursor = 'not-allowed';
  btn.style.opacity = '0.5';
});

// ============================================
// Hover effects sur les images
// ============================================
document.querySelectorAll('.project-media img').forEach(img => {
  img.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05)';
  });
  
  img.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
  });
});

// ============================================
// Mode sombre (optionnel - à décommenter)
// ============================================
/*
function initDarkMode() {
  const darkModeToggle = document.getElementById('dark-mode-toggle');
  const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (localStorage.getItem('darkMode') === 'true' || (prefersDarkMode && !localStorage.getItem('darkMode'))) {
    document.documentElement.style.colorScheme = 'dark';
    if (darkModeToggle) darkModeToggle.checked = true;
  }
  
  if (darkModeToggle) {
    darkModeToggle.addEventListener('change', function() {
      if (this.checked) {
        document.documentElement.style.colorScheme = 'dark';
        localStorage.setItem('darkMode', 'true');
      } else {
        document.documentElement.style.colorScheme = 'light';
        localStorage.setItem('darkMode', 'false');
      }
    });
  }
}

initDarkMode();
*/

// ============================================
// Log au chargement
// ============================================
console.log('Portfolio de Junior Constantin Bete Owatta - Chargé avec succès');
console.log('Contact: betejunior4@gmail.com');
