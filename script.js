document.addEventListener('DOMContentLoaded', () => {
    console.log('TENET System Initialized');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger dashboard graph animation if the dashboard is visible
                if (entry.target.classList.contains('dashboard-mockup')) {
                    animateDashboard();
                }
            }
        });
    }, observerOptions);

    // Fade-in sections
    document.querySelectorAll('.section, .dashboard-mockup').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });

    // Add visible class styling dynamically since we set inline styles above
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    function animateDashboard() {
        const bars = document.querySelectorAll('.mini-graph .bar');
        bars.forEach((bar, index) => {
            bar.style.transition = 'height 1s cubic-bezier(0.4, 0, 0.2, 1)';
            bar.style.transitionDelay = `${index * 0.1}s`;
            // Reset height to 0 first to ensure animation plays
            const targetHeight = bar.style.height;
            bar.style.height = '0%';

            setTimeout(() => {
                bar.style.height = targetHeight;
            }, 100);
        });
    }
});
