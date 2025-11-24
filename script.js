document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling logic removed in favor of CSS scroll-behavior

    // Simple intersection observer for fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class to elements we want to animate
    const animatedElements = document.querySelectorAll('.activity-card, .about-text, .leader-profile, .section-header, .role-card');

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        el.style.transitionDelay = `${index * 0.05}s`; // Stagger effect
        observer.observe(el);
    });

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Fish Animation Logic
    const fishContainer = document.getElementById('fish-container');
    const fishEmojis = ['🐟', '🐠', '🐡', '🦈'];

    function createFish(isInitial = false) {
        const fish = document.createElement('div');
        fish.classList.add('fish');
        fish.textContent = fishEmojis[Math.floor(Math.random() * fishEmojis.length)];

        // Random positioning
        const topPos = Math.random() * 80 + 10; // 10% to 90% height
        fish.style.top = `${topPos}%`;

        // Random size
        const size = Math.random() * 1.5 + 1;
        fish.style.fontSize = `${size}rem`;

        // Random speed
        const duration = Math.random() * 15 + 10; // 10-25s
        fish.style.animationDuration = `${duration}s`;

        // Random delay
        if (isInitial) {
            fish.style.animationDelay = `-${Math.random() * 10}s`;
        } else {
            fish.style.animationDelay = '0s';
        }

        fishContainer.appendChild(fish);

        // Remove fish after animation
        setTimeout(() => {
            fish.remove();
        }, duration * 1000);
    }

    // Spawn initial fish
    for (let i = 0; i < 15; i++) {
        createFish(true);
    }

    // Keep spawning fish
    setInterval(() => createFish(false), 2000);

    // Parallax effect for hero background
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    // Gallery Carousel
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const dots = Array.from(document.querySelectorAll('.dot'));

    if (track && slides.length > 0) {
        let currentIndex = 0;
        let autoAdvanceInterval;

        const updateCarousel = () => {
            const slideWidth = slides[0].getBoundingClientRect().width;
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

            // Update dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        };

        const startAutoAdvance = () => {
            // Clear existing interval
            if (autoAdvanceInterval) {
                clearInterval(autoAdvanceInterval);
            }
            // Start new interval
            autoAdvanceInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateCarousel();
            }, 5000);
        };

        nextBtn?.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
            startAutoAdvance(); // Reset timer
        });

        prevBtn?.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
            startAutoAdvance(); // Reset timer
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
                startAutoAdvance(); // Reset timer
            });
        });

        // Start auto-advance
        startAutoAdvance();

        // Update on window resize
        window.addEventListener('resize', updateCarousel);
    }

    // Animated Counter for Stats
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0) {
        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            };

            updateCounter();
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(stat => counterObserver.observe(stat));
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
