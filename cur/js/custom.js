// بسم الله الرحمن الرحيم

// Custom JavaScript for Dar Al Amirat

document.addEventListener('DOMContentLoaded', function() {
    // Initialize lazy loading images
    const lazyImages = document.querySelectorAll('img.lazy-load');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy-load');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(function(img) {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for older browsers
        lazyImages.forEach(function(img) {
            img.src = img.dataset.src;
        });
    }
    
    // Mobile menu toggle
    const menuTrigger = document.querySelector('.menu-trigger');
    const sidePanel = document.getElementById('side-panel');
    
    if (menuTrigger && sidePanel) {
        menuTrigger.addEventListener('click', function() {
            sidePanel.classList.toggle('active');
        });
    }
    
    // Search functionality
    const searchTrigger = document.querySelector('.header-search-trigger');
    
    if (searchTrigger) {
        searchTrigger.addEventListener('click', function() {
            // Trigger Salla search modal
            if (window.salla && salla.event) {
                salla.event.dispatch('search::open');
            }
        });
    }
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add fade-in animation on scroll
    const animatedElements = document.querySelectorAll('[data-emergence="hidden"]');
    
    if ('IntersectionObserver' in window) {
        const fadeObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(function(element) {
            fadeObserver.observe(element);
        });
    }
});

// Add custom event listeners for Salla components
if (window.Salla) {
    Salla.onReady(function() {
        console.log('Salla is ready');
        
        // Listen for cart updates
        document.addEventListener('cart::updated', function() {
            console.log('Cart updated');
        });
        
        // Listen for product views
        document.addEventListener('product::viewed', function(event) {
            console.log('Product viewed:', event.detail);
        });
    });
}

