document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Swiper Carousel (Optimized for Mobile-First)
    // "Mostrar 1 imagem grande por vez no celular, Ocupa quase toda largura, swipe no dedo, autoplay 4s, loop infinito"
    const swiper = new Swiper('.mySwiper', {
        slidesPerView: 1, // 1 imagem por vez no mobile
        spaceBetween: 20, // Espaço entre os slides
        grabCursor: true,
        centeredSlides: true,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // pausa ao passar o dedo/mouse
        },
        speed: 600, // transição suave
        breakpoints: {
            // Em telas maiores, podemos mostrar um pouco mais das bordas das outras
            768: {
                slidesPerView: 'auto',
                spaceBetween: 30,
                centeredSlides: true,
            }
        }
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // VSL Video Unmute Logic
    const vslContainer = document.getElementById('vsl-container');
    const vslVideo = document.getElementById('vsl-video');
    const unmuteOverlay = document.getElementById('unmute-overlay');

    if (vslContainer && vslVideo && unmuteOverlay) {
        vslContainer.addEventListener('click', () => {
            if (vslVideo.muted) {
                vslVideo.muted = false;
                vslVideo.currentTime = 0; // Restart video on unmute
                unmuteOverlay.classList.add('hidden');
            } else {
                if (vslVideo.paused) {
                    vslVideo.play();
                } else {
                    vslVideo.pause();
                }
            }
        });
    }
});
