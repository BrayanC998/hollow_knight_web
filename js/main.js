document.addEventListener('DOMContentLoaded', function() {
    console.log('Hollow Knight Guide - Sitio cargado correctamente');

    initSmoothScroll();
    initAdPlaceholders();
    initMobileMenu();
    trackPageView();
});

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#' || href.length <= 1) return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initAdPlaceholders() {
    const adSlots = document.querySelectorAll('.adsense-ad-slot');

    adSlots.forEach((slot, index) => {
        if (slot.children.length === 0) {
            const placeholder = document.createElement('div');
            placeholder.className = 'ad-placeholder';
            placeholder.innerHTML = `
                <p style="color: #666; font-size: 0.9rem;">
                    [ Espacio publicitario ${index + 1} ]<br>
                    <small>Google AdSense se insertará aquí</small>
                </p>
            `;
            slot.appendChild(placeholder);
        }
    });

    setTimeout(() => {
        lazyLoadAds();
    }, 1000);
}

function lazyLoadAds() {
    const adObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const adSlot = entry.target;
                adSlot.classList.add('ad-visible');
                console.log('Ad slot visible:', adSlot.id);
                adObserver.unobserve(adSlot);
            }
        });
    }, {
        rootMargin: '50px'
    });

    document.querySelectorAll('.adsense-ad-slot').forEach(ad => {
        adObserver.observe(ad);
    });
}

function initMobileMenu() {
    const nav = document.querySelector('.main-nav');

    if (window.innerWidth <= 768) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '☰';
        menuToggle.setAttribute('aria-label', 'Toggle menu');

        const header = document.querySelector('.header-content');
        if (header && !document.querySelector('.menu-toggle')) {
            header.insertBefore(menuToggle, nav);

            menuToggle.addEventListener('click', function() {
                nav.classList.toggle('nav-open');
                this.innerHTML = nav.classList.contains('nav-open') ? '✕' : '☰';
            });
        }
    }
}

function trackPageView() {
    const pageData = {
        url: window.location.href,
        title: document.title,
        timestamp: new Date().toISOString()
    };

    console.log('Page view:', pageData);
}

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const nav = document.querySelector('.main-nav');
        if (nav) {
            nav.classList.remove('nav-open');
        }
    }
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');

    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

const pagePerformance = {
    logPerformance: function() {
        if ('performance' in window) {
            window.addEventListener('load', function() {
                const perfData = performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                const connectTime = perfData.responseEnd - perfData.requestStart;

                console.log('Métricas de rendimiento:');
                console.log('Tiempo de carga:', pageLoadTime + 'ms');
                console.log('Tiempo de conexión:', connectTime + 'ms');
            });
        }
    }
};

pagePerformance.logPerformance();