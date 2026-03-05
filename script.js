document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // CUSTOM CURSOR
    // ==========================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorGlow = document.querySelector('.cursor-glow');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Move dot instantly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Move glow with slight delay using requestAnimationFrame for smoothness
        cursorGlow.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Make cursor expand on hover over clickable elements
    const clickables = document.querySelectorAll('a, button, input, textarea');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.style.width = '60px';
            cursorGlow.style.height = '60px';
            cursorGlow.style.backgroundColor = 'rgba(255, 183, 3, 0.2)';
            cursorGlow.style.border = '1px solid rgba(255, 183, 3, 0.8)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorGlow.style.width = '40px';
            cursorGlow.style.height = '40px';
            cursorGlow.style.backgroundColor = 'transparent';
            cursorGlow.style.border = '1px solid rgba(255, 123, 0, 0.5)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // ==========================================
    // FLOATING BACKGROUND EMBERS
    // ==========================================
    const emberContainer = document.getElementById('ember-container');
    const maxEmbers = 30;

    function createEmber() {
        if (emberContainer.childElementCount > maxEmbers) return;

        const ember = document.createElement('div');
        ember.classList.add('ember');

        // Randomize properties
        const size = Math.random() * 5 + 2; // 2px to 7px
        const startPosX = Math.random() * window.innerWidth;
        const duration = Math.random() * 5 + 3; // 3s to 8s
        const color = Math.random() > 0.5 ? '#ff7b00' : '#ffb703'; // orange or yellow

        ember.style.width = `${size}px`;
        ember.style.height = `${size}px`;
        ember.style.left = `${startPosX}px`;
        ember.style.backgroundColor = color;
        ember.style.boxShadow = `0 0 ${size * 2}px ${color}`;

        emberContainer.appendChild(ember);

        // Animate using Web Animations API
        const animation = ember.animate([
            { transform: `translateY(0) scale(1)`, opacity: 0 },
            { opacity: 0.8, offset: 0.1 },
            { transform: `translateY(-${window.innerHeight + 50}px) translateX(${Math.random() * 100 - 50}px) scale(0)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'ease-in'
        });

        // Clean up DOM after animation completes
        animation.onfinish = () => {
            ember.remove();
        };
    }

    // Generate embers constantly
    setInterval(createEmber, 300);

    // ==========================================
    // BUTTON FLAME PARTICLES ON HOVER
    // ==========================================
    const flameButtons = document.querySelectorAll('.btn-flame');

    flameButtons.forEach(btn => {
        let interval;
        const particleContainer = btn.querySelector('.fire-particles');

        btn.addEventListener('mouseenter', () => {
            interval = setInterval(() => {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.bottom = '0';
                particle.style.left = `${Math.random() * 100}%`;
                
                const size = Math.random() * 4 + 2;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.background = Math.random() > 0.5 ? '#ff3b1d' : '#ffb703';
                particle.style.borderRadius = '50%';
                particle.style.pointerEvents = 'none';

                particleContainer.appendChild(particle);

                const anim = particle.animate([
                    { transform: 'translateY(0) scale(1)', opacity: 1 },
                    { transform: `translateY(-${Math.random() * 30 + 20}px) scale(0)`, opacity: 0 }
                ], {
                    duration: Math.random() * 500 + 300,
                    easing: 'ease-out'
                });

                anim.onfinish = () => particle.remove();
            }, 50);
        });

        btn.addEventListener('mouseleave', () => {
            clearInterval(interval);
        });
    });

    // ==========================================
    // SMOOTH SCROLL FOR NAV LINKS
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
