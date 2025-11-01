// Carousel functionality
function moveCarousel(carouselId, direction) {
    const carousel = document.getElementById(carouselId);
    
    // Check if this is an infinite carousel
    const isInfinite = carousel.classList.contains('infinite-carousel');
    
    if (isInfinite && carousel.pauseInfinite) {
        // For infinite carousel with CSS animation, just pause/resume
        if (direction === -1) {
            // Pause animation
            carousel.pauseInfinite();
        } else if (direction === 1) {
            // Pause animation
            carousel.pauseInfinite();
        }
        
        // Resume infinite carousel after a delay
        setTimeout(() => {
            carousel.resumeInfinite();
        }, 2000);
        return; // Don't do manual transform
    } else {
        // Regular carousel behavior
        const cardWidth = 280 + 20; // card width + gap
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        
        // Get current position from computed style or default to 0
        let currentTransform = carousel.style.transform || 'translateX(0px)';
        const match = currentTransform.match(/-?\d+/);
        let currentX = match ? parseInt(match[0]) : 0;
        
        if (direction === -1 && currentX < 0) {
            currentX = Math.min(currentX + cardWidth, 0);
        } else if (direction === 1 && Math.abs(currentX) < maxScroll) {
            currentX = Math.max(currentX - cardWidth, -maxScroll);
        }
        
        carousel.style.transform = `translateX(${currentX}px)`;
    }
}

// Infinite auto-scroll carousel function
function startInfiniteCarousel(carouselId) {
    const carousel = document.getElementById(carouselId);
    
    // Get original cards and clone them for infinite loop
    const originalCards = Array.from(carousel.children);
    
    // Clone all cards to create seamless infinite loop
    originalCards.forEach(card => {
        const clone1 = card.cloneNode(true);
        const clone2 = card.cloneNode(true);
        carousel.appendChild(clone1);
        carousel.appendChild(clone2);
    });
    
    // Store pause and resume functions on the carousel element for CSS animation
    carousel.pauseInfinite = function() {
        carousel.style.animationPlayState = 'paused';
    };
    
    carousel.resumeInfinite = function() {
        carousel.style.animationPlayState = 'running';
    };
}

// Initialize carousels
document.addEventListener('DOMContentLoaded', function() {
    // Only start infinite carousel if it's not already started
    const carousel1 = document.getElementById('carousel1');
    if (carousel1 && !carousel1.dataset.infiniteStarted) {
        startInfiniteCarousel('carousel1');
        carousel1.dataset.infiniteStarted = 'true';
    }
    
    // Start infinite carousel for carousel2 as well
    const carousel2 = document.getElementById('carousel2');
    if (carousel2 && !carousel2.dataset.infiniteStarted) {
        startInfiniteCarousel('carousel2');
        carousel2.dataset.infiniteStarted = 'true';
    }
    
    const carousels = document.querySelectorAll('.carousel');
    
    // Add touch swipe support
    carousels.forEach(carousel => {
        const isInfinite = carousel.classList.contains('infinite-carousel');
        
        // Only add mouse drag for non-infinite carousels
        if (!isInfinite) {
            let startX = 0;
            let scrollLeft = 0;
            let isDown = false;
            
            carousel.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - carousel.offsetLeft;
                scrollLeft = carousel.scrollLeft;
            });
            
            carousel.addEventListener('mouseleave', () => {
                isDown = false;
            });
            
            carousel.addEventListener('mouseup', () => {
                isDown = false;
            });
            
            carousel.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - carousel.offsetLeft;
                const walk = (x - startX) * 2;
                carousel.scrollLeft = scrollLeft - walk;
            });
        }
        
        // Touch events
        let touchStart = 0;
        let touchEnd = 0;
        
        carousel.addEventListener('touchstart', (e) => {
            touchStart = e.touches[0].clientX;
        });
        
        carousel.addEventListener('touchend', (e) => {
            touchEnd = e.changedTouches[0].clientX;
            handleSwipe();
        });
        
        function handleSwipe() {
            const swipeThreshold = 50; // Minimum swipe distance
            const diff = touchStart - touchEnd;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left
                    const carouselId = carousel.id;
                    moveCarousel(carouselId, 1);
                } else {
                    // Swipe right
                    const carouselId = carousel.id;
                    moveCarousel(carouselId, -1);
                }
            }
        }
    });
});

// Add smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation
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

// Observe all sections
document.querySelectorAll('.hero-banner, .products-carousel, .sections').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

