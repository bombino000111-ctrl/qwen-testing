/* Stationery Business Website - Main JavaScript */
/* Design System: Organized Elegance */

document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // MOBILE NAVIGATION TOGGLE
  // ============================================
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  }
  
  // ============================================
  // SCROLL REVEAL ANIMATION
  // ============================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;
    
    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('visible');
      }
    });
  };
  
  if (revealElements.length > 0) {
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load
  }
  
  // ============================================
  // SCROLL TO TOP BUTTON
  // ============================================
  const scrollToTopBtn = document.querySelector('.scroll-to-top');
  
  if (scrollToTopBtn) {
    const toggleScrollToTop = () => {
      if (window.scrollY > 400) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    };
    
    window.addEventListener('scroll', toggleScrollToTop);
    
    scrollToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // ============================================
  // ACTIVE NAV LINK
  // ============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
  
  // ============================================
  // PRODUCT CARD INTERACTIONS
  // ============================================
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s ease-out';
    });
  });
  
  // ============================================
  // FORM VALIDATION (Basic)
  // ============================================
  const forms = document.querySelectorAll('form[data-validate]');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      let isValid = true;
      const inputs = form.querySelectorAll('.form-input[required], .form-select[required], .form-textarea[required]');
      
      inputs.forEach(input => {
        const errorElement = input.parentElement.querySelector('.form-error');
        
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--alert)';
          
          if (errorElement) {
            errorElement.textContent = 'This field is required';
            errorElement.classList.remove('hidden');
          }
        } else {
          input.style.borderColor = 'var(--neutral)';
          
          if (errorElement) {
            errorElement.classList.add('hidden');
          }
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            isValid = false;
            input.style.borderColor = 'var(--alert)';
            
            if (errorElement) {
              errorElement.textContent = 'Please enter a valid email address';
              errorElement.classList.remove('hidden');
            }
          }
        }
      });
      
      if (!isValid) {
        e.preventDefault();
      }
    });
    
    // Clear error on input
    const inputs = form.querySelectorAll('.form-input, .form-select, .form-textarea');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        this.style.borderColor = 'var(--neutral)';
        const errorElement = this.parentElement.querySelector('.form-error');
        if (errorElement) {
          errorElement.classList.add('hidden');
        }
      });
    });
  });
  
  // ============================================
  // QUANTITY SELECTOR
  // ============================================
  const quantityContainers = document.querySelectorAll('.quantity-selector');
  
  quantityContainers.forEach(container => {
    const decreaseBtn = container.querySelector('.quantity-decrease');
    const increaseBtn = container.querySelector('.quantity-increase');
    const input = container.querySelector('.quantity-input');
    
    if (decreaseBtn && increaseBtn && input) {
      decreaseBtn.addEventListener('click', function() {
        const currentValue = parseInt(input.value) || 1;
        if (currentValue > 1) {
          input.value = currentValue - 1;
        }
      });
      
      increaseBtn.addEventListener('click', function() {
        const currentValue = parseInt(input.value) || 1;
        if (currentValue < 999) {
          input.value = currentValue + 1;
        }
      });
      
      input.addEventListener('change', function() {
        let value = parseInt(this.value);
        if (isNaN(value) || value < 1) {
          this.value = 1;
        } else if (value > 999) {
          this.value = 999;
        }
      });
    }
  });
  
  // ============================================
  // ACCORDION FAQ (For Wholesale Page)
  // ============================================
  const accordionItems = document.querySelectorAll('.accordion-item');
  
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');
    
    if (header && content) {
      header.addEventListener('click', function() {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        accordionItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.accordion-content');
          if (otherContent) {
            otherContent.style.maxHeight = null;
          }
        });
        
        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        } else {
          content.style.maxHeight = null;
        }
      });
    }
  });
  
  // ============================================
  // FILTER TAGS REMOVAL
  // ============================================
  const filterTags = document.querySelectorAll('.filter-tag .remove-filter');
  
  filterTags.forEach(tag => {
    tag.addEventListener('click', function() {
      const parent = this.parentElement;
      if (parent) {
        parent.remove();
      }
    });
  });
  
  // ============================================
  // CART COUNT UPDATE (Demo)
  // ============================================
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
  const cartCountElement = document.querySelector('.cart-count');
  let cartCount = 0;
  
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      cartCount++;
      if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        
        // Animate cart icon
        cartCountElement.parentElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
          cartCountElement.parentElement.style.transform = 'scale(1)';
        }, 200);
      }
    });
  });
  
  // ============================================
  // LAZY LOADING IMAGES
  // ============================================
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px 0px'
  });
  
  lazyImages.forEach(img => imageObserver.observe(img));
  
  // ============================================
  // TESTIMONIAL STARS RENDERING
  // ============================================
  const starContainers = document.querySelectorAll('[data-rating]');
  
  starContainers.forEach(container => {
    const rating = parseInt(container.dataset.rating);
    let starsHTML = '';
    
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        starsHTML += '★';
      } else {
        starsHTML += '☆';
      }
    }
    
    container.innerHTML = starsHTML;
  });
  
  console.log('Stationery website initialized successfully');
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});
