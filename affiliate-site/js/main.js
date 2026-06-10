// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Sample Products Data
const products = [
    {
        id: 1,
        title: "Alpilean - Weight Loss Supplement",
        category: "Health & Fitness",
        description: "Natural weight loss solution that targets low inner body temperature to boost metabolism and burn fat.",
        price: "$49.00",
        rating: 4.8,
        reviews: 2847,
        image: "🌿",
        platform: "ClickBank",
        affiliateLink: "#" // Replace with your actual ClickBank hoplink
    },
    {
        id: 2,
        title: "Wealth DNA Code",
        category: "Make Money Online",
        description: "Activate your wealth DNA and unlock financial abundance with this powerful manifestation program.",
        price: "$37.00",
        rating: 4.6,
        reviews: 1523,
        image: "💰",
        platform: "DigiStore24",
        affiliateLink: "#" // Replace with your actual DigiStore24 affiliate link
    },
    {
        id: 3,
        title: "His Secret Obsession",
        category: "Relationships",
        description: "Discover the secret key to a man's heart and create an unbreakable bond with the hero instinct.",
        price: "$47.00",
        rating: 4.9,
        reviews: 3241,
        image: "💕",
        platform: "ClickBank",
        affiliateLink: "#" // Replace with your actual ClickBank hoplink
    },
    {
        id: 4,
        title: "Super Affiliate System",
        category: "Make Money Online",
        description: "Learn how to become a successful affiliate marketer with this comprehensive training program.",
        price: "$997.00",
        rating: 4.7,
        reviews: 892,
        image: "📈",
        platform: "DigiStore24",
        affiliateLink: "#" // Replace with your actual DigiStore24 affiliate link
    },
    {
        id: 5,
        title: "Brain Training for Dogs",
        category: "Personal Development",
        description: "Transform your dog's behavior with proven brain training techniques and exercises.",
        price: "$47.00",
        rating: 4.8,
        reviews: 1876,
        image: "🐕",
        platform: "DigiStore24",
        affiliateLink: "#" // Replace with your actual DigiStore24 affiliate link
    },
    {
        id: 6,
        title: "Manifestation Magic",
        category: "Spirituality",
        description: "Harness the power of sound waves to manifest your dreams and transform your life.",
        price: "$39.00",
        rating: 4.5,
        reviews: 2134,
        image: "✨",
        platform: "DigiStore24",
        affiliateLink: "#" // Replace with your actual DigiStore24 affiliate link
    },
    {
        id: 7,
        title: "Tube Mastery And Monetization",
        category: "Make Money Online",
        description: "Learn how to build a profitable YouTube channel without showing your face.",
        price: "$497.00",
        rating: 4.6,
        reviews: 1456,
        image: "📺",
        platform: "ClickBank",
        affiliateLink: "#" // Replace with your actual ClickBank hoplink
    },
    {
        id: 8,
        title: "Smoothie Diet",
        category: "Health & Fitness",
        description: "Lose weight and detox your body with delicious and nutritious smoothie recipes.",
        price: "$37.00",
        rating: 4.7,
        reviews: 2567,
        image: "🥤",
        platform: "DigiStore24",
        affiliateLink: "#" // Replace with your actual DigiStore24 affiliate link
    },
    {
        id: 9,
        title: "AI Copywriting Software",
        category: "Software & Tools",
        description: "Generate high-converting copy in seconds with advanced AI technology.",
        price: "$97.00/month",
        rating: 4.8,
        reviews: 987,
        image: "🤖",
        platform: "DigiStore24",
        affiliateLink: "#" // Replace with your actual DigiStore24 affiliate link
    }
];

// Load Featured Products on Homepage
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (featuredContainer) {
        const featuredProducts = products.slice(0, 6);
        featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    }
}

// Create Product Card HTML
function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">${product.image}</div>
            <div class="product-content">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <a href="${product.affiliateLink}" class="btn btn-buy" target="_blank" rel="noopener noreferrer">
                        Buy Now <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}

// Generate Star Rating
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Newsletter Form Handler
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        // Here you would typically send the email to your email marketing service
        // For now, we'll just show a success message
        alert(`Thank you for subscribing! We'll send updates to: ${email}`);
        newsletterForm.reset();
    });
}

// Load All Products Function (for products page)
function loadAllProducts() {
    const productsContainer = document.getElementById('allProducts');
    if (productsContainer) {
        productsContainer.innerHTML = products.map(product => createProductCard(product)).join('');
    }
}

// Filter Products by Category
function filterProductsByCategory(category) {
    const productsContainer = document.getElementById('categoryProducts');
    if (productsContainer) {
        const filteredProducts = products.filter(product => 
            product.category.toLowerCase().includes(category.toLowerCase())
        );
        
        if (filteredProducts.length > 0) {
            productsContainer.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
        } else {
            productsContainer.innerHTML = '<p class="text-center">No products found in this category.</p>';
        }
    }
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add Active Class to Current Page Navigation
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    setActiveNavigation();
    
    // Add fade-in animation to cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .feature-card, .category-card, .testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// Console message for developers
console.log('%c TopProducts Review - Affiliate Marketing Website ', 'background: #2563eb; color: white; font-size: 16px; padding: 10px;');
console.log('%c Remember to replace the affiliate links with your actual ClickBank and DigiStore24 hoplinks! ', 'background: #f59e0b; color: white; font-size: 12px; padding: 5px;');
