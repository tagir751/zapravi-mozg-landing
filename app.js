// Telegram profile URL - легко изменить здесь
let TELEGRAM_URL = 'https://t.me/TagirFeo'; // ОБНОВЛЕНО: реальный Telegram URL

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile Navigation Toggle
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking on a link
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Smooth scroll to section
function smoothScrollTo(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// FAQ Toggle
function toggleFAQ(faqId) {
    const answer = document.getElementById(`faq-${faqId}`);
    const question = document.querySelector(`[data-faq="${faqId}"]`);
    
    if (answer && question) {
        const isOpen = answer.classList.contains('open');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-answer').forEach(item => {
            item.classList.remove('open');
        });
        document.querySelectorAll('.faq-question').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle current item if it wasn't open
        if (!isOpen) {
            answer.classList.add('open');
            question.classList.add('active');
        }
    }
}

// Open Telegram profile
function openTelegram() {
    console.log('openTelegram called, URL:', TELEGRAM_URL);
    
    if (TELEGRAM_URL && TELEGRAM_URL !== 'https://t.me/your_username') {
        // Открыть Telegram в новой вкладке
        window.open(TELEGRAM_URL, '_blank');
        
        // Отследить событие клика для аналитики
        trackEvent('cta_click', {
            'button_type': 'telegram_signup',
            'telegram_url': TELEGRAM_URL
        });
    } else {
        // Показать сообщение, если URL не настроен
        alert('⚠️ Telegram URL еще не настроен!\n\n🛠️ Для настройки:\n1. Откройте файл app.js\n2. Замените TELEGRAM_URL на ваш реальный адрес\n\n📱 Пример: https://t.me/your_username');
        console.log('❌ Замените TELEGRAM_URL в app.js на ваш реальный Telegram URL');
    }
}

// Active navigation highlight
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100; // Offset for fixed navbar
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            // Remove active class from all nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to current section's nav link
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    console.log('🧠 DOM загружен, настраиваем события...');
    console.log('📱 Telegram URL настроен: ' + TELEGRAM_URL);
    
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                smoothScrollTo(targetId);
                closeMobileMenu();
            }
        });
    });
    
    // CTA buttons - находим их после загрузки DOM
    const ctaButtons = document.querySelectorAll('.cta-button');
    console.log('🔘 Найдено CTA кнопок:', ctaButtons.length);
    
    ctaButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`🔘 Нажата CTA кнопка ${index + 1}`);
            openTelegram();
        });
    });
    
    // Navigation CTA button (in menu)
    const navCtaButton = document.querySelector('.cta-nav');
    if (navCtaButton) {
        navCtaButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🔘 Нажата навигационная CTA кнопка');
            openTelegram();
        });
    }
    
    // FAQ questions
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqId = this.getAttribute('data-faq');
            toggleFAQ(faqId);
        });
    });
    
    // Scroll event for active navigation
    window.addEventListener('scroll', highlightActiveSection);
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && hamburger && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Handle escape key to close mobile menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
    
    // Initial highlight of active section
    highlightActiveSection();
    
    console.log('✅ Все события настроены успешно!');
    console.log('🚀 CTA кнопки настроены на: ' + TELEGRAM_URL);
});

// Smooth scroll polyfill for older browsers
if (!window.CSS || !CSS.supports('scroll-behavior', 'smooth')) {
    const smoothScrollPolyfill = function(target, duration = 1000) {
        const targetElement = document.getElementById(target);
        if (!targetElement) return;
        
        const targetPosition = targetElement.offsetTop - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }
        
        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }
        
        requestAnimationFrame(animation);
    };
    
    // Override smoothScrollTo function for older browsers
    window.smoothScrollTo = function(targetId) {
        smoothScrollPolyfill(targetId);
    };
}

// Add CSS class for active nav links
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--color-primary) !important;
        position: relative;
    }
    
    .nav-link.active::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        right: 0;
        height: 2px;
        background: var(--color-primary);
        border-radius: 1px;
    }
    
    @media (max-width: 768px) {
        .nav-link.active::after {
            display: none;
        }
    }
`;
document.head.appendChild(style);

// Utility function to update Telegram URL (for easy configuration)
window.setTelegramURL = function(url) {
    TELEGRAM_URL = url;
    console.log('✅ Telegram URL обновлен:', url);
    alert('✅ Telegram URL успешно обновлен!\n\n📱 Новый адрес: ' + url);
};

// Console message for setup
console.log('🧠 Заправь мозг - Landing Page загружен!');
console.log('📱 Telegram URL настроен: ' + TELEGRAM_URL);
console.log('🔧 Для изменения URL используйте: setTelegramURL("https://t.me/your_username")');

// Analytics tracking (готово для Google Analytics или других систем)
function trackEvent(eventName, properties = {}) {
    // Добавьте здесь код для отправки событий в аналитику
    console.log('📊 Event:', eventName, properties);
    
    // Пример для Google Analytics 4:
    // gtag('event', eventName, properties);
    
    // Пример для Facebook Pixel:
    // fbq('track', eventName, properties);
}