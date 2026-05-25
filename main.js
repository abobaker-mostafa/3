// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل شريط التنقل
    initNavbar();

    // تفعيل الأنيميشن عند التمرير
    initScrollAnimations();

    // تفعيل فلتر المشاريع
    initProjectFilter();

    // تفعيل مهارات الدوائر المتحركة
    initSkillCircles();

    // تفعيل النموذج
    initContactForm();

    // تفعيل تأثير الماوس
    initMouseEffect();

    // تفعيل القائمة في الجوال
    initMobileMenu();
});

// شريط التنقل
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    // تغيير شكل شريط التنقل عند التمرير
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // تحديث الرابط النشط
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // التمرير السلس عند النقر على الروابط
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            const navbarHeight = navbar.offsetHeight;

            window.scrollTo({
                top: targetSection.offsetTop - navbarHeight,
                behavior: 'smooth'
            });
        });
    });
}

// الأنيميشن عند التمرير
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');

                // إذا كان عنصر مهارة، قم بتحريك الدوائر
                if (entry.target.classList.contains('skill-item')) {
                    const skillBar = entry.target.querySelector('.skill-bar');
                    if (skillBar) {
                        const percentage = skillBar.getAttribute('data-percentage');
                        skillBar.style.background = `conic-gradient(var(--primary-color) ${percentage}%, transparent 0)`;
                    }
                }
            }
        });
    }, observerOptions);

    // مراقبة العناصر القابلة للتحريك
    const animateElements = document.querySelectorAll('.about-image, .about-text, .project-card, .skill-item, .contact-info, .contact-form');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// فلتر المشاريع
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // تحديث الأزرار النشطة
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// مهارات الدوائر المتحركة
function initSkillCircles() {
    const skillItems = document.querySelectorAll('.skill-item');

    skillItems.forEach(item => {
        const skillBar = item.querySelector('.skill-bar');
        if (skillBar) {
            const percentage = skillBar.getAttribute('data-percentage');
            skillBar.style.background = `conic-gradient(var(--primary-color) 0%, transparent 0)`;

            // تحريك العداد
            const percentageText = item.querySelector('.skill-percentage');
            let currentPercentage = 0;
            const increment = parseInt(percentage) / 50;

            const interval = setInterval(() => {
                currentPercentage += increment;
                if (currentPercentage >= parseInt(percentage)) {
                    currentPercentage = parseInt(percentage);
                    clearInterval(interval);
                }
                percentageText.textContent = Math.round(currentPercentage) + '%';
            }, 30);
        }
    });
}

// نموذج الاتصال
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // التحقق من الحقول
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
                showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
                return;
            }

            // محاكاة إرسال البيانات
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'جاري الإرسال...';
            submitButton.disabled = true;

            setTimeout(() => {
                showNotification('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً', 'success');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
}

// إظهار الإشعارات
function showNotification(message, type) {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // إضافة الإشعار إلى الصفحة
    document.body.appendChild(notification);

    // إظهار الإشعار
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // إخفاء الإشعار بعد فترة
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// تأثير الماوس
function initMouseEffect() {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mousemove', function(e) {
            const shapes = document.querySelectorAll('.shape');
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 20;
                const xOffset = (window.innerWidth / 2 - e.clientX) / speed;
                const yOffset = (window.innerHeight / 2 - e.clientY) / speed;

                shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
        });
    }
}

// القائمة في الجوال
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');

            // تغيير أيقونة القائمة
            const icon = this.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // إغلاق القائمة عند النقر على رابط
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// تأثير الكتابة المتحركة للنص
function initTypingEffect() {
    const element = document.querySelector('.animate-text');
    if (!element) return;

    const text = element.textContent;
    element.textContent = '';

    let index = 0;
    const typingSpeed = 50;

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, typingSpeed);
        }
    }

    type();
}

// تأثير Parallax
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;

        // تأثير Parallax للخلفية
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${scrollPosition * speed}px)`;
        });
    });
}

// تهيئة جميع التأثيرات عند تحميل الصفحة
window.addEventListener('load', function() {
    initTypingEffect();
    initParallax();
});

// تحسين الأداء باستخدام requestAnimationFrame
let ticking = false;

window.addEventListener('scroll', function() {
    if (!ticking) {
        window.requestAnimationFrame(function() {
            // تحديث العناصر عند التمرير
            updateElementsOnScroll();
            ticking = false;
        });
        ticking = true;
    }
});

function updateElementsOnScroll() {
    const scrollPosition = window.scrollY;

    // تحديث تأثيرات Parallax
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.1;
        shape.style.transform = `translateY(${scrollPosition * speed}px)`;
    });

    // تحديث شريط التنقل
    const navbar = document.querySelector('.navbar');
    if (scrollPosition > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
