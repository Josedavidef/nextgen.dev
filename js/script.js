/* ═══════════════════════════════════════════════════════════
   NextGen Dev — Portfolio Scripts v2
   Particles, Carousel, Modal, Animations, Navigation
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    // ─── Initialize AOS ───
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
    });

    // ═══════════════════════════════════════════
    // PARTICLE SYSTEM (enhanced)
    // ═══════════════════════════════════════════
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.15;
            this.hue = Math.random() > 0.6 ? 187 : 270; // cyan or violet
            this.color = `hsla(${this.hue}, 100%, 60%, ${this.opacity})`;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    const force = (150 - dist) / 150;
                    this.x -= dx * force * 0.015;
                    this.y -= dy * force * 0.015;
                }
            }

            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();

            // Glow effect for larger particles
            if (this.size > 1.3) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${this.hue}, 100%, 60%, ${this.opacity * 0.08})`;
                ctx.fill();
            }
        }
    }

    function initParticles() {
        const count = Math.min(Math.floor((canvas.width * canvas.height) / 7000), 180);
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    const opacity = (1 - dist / 140) * 0.12;
                    const gradient = ctx.createLinearGradient(
                        particles[i].x, particles[i].y,
                        particles[j].x, particles[j].y
                    );
                    gradient.addColorStop(0, `hsla(${particles[i].hue}, 100%, 60%, ${opacity})`);
                    gradient.addColorStop(1, `hsla(${particles[j].hue}, 100%, 60%, ${opacity})`);
                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        requestAnimationFrame(animateParticles);
    }

    canvas.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    initParticles();
    animateParticles();

    // ═══════════════════════════════════════════
    // NAVBAR
    // ═══════════════════════════════════════════
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // Active link
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }, { passive: true });

    // Mobile toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinksContainer = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // ═══════════════════════════════════════════
    // COUNTER ANIMATION
    // ═══════════════════════════════════════════
    function animateCounters() {
        document.querySelectorAll('.stat-number[data-count]').forEach(counter => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(target * eased);
                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target;
                }
            }
            requestAnimationFrame(update);
        });
    }

    let counterTriggered = false;
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterTriggered) {
                counterTriggered = true;
                animateCounters();
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) counterObserver.observe(statsSection);

    // ═══════════════════════════════════════════
    // PROJECTS CAROUSEL
    // ═══════════════════════════════════════════
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');
    let currentSlide = 0;
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;

    function getCardsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    function getTotalSlides() {
        return Math.max(1, track.children.length - getCardsPerView() + 1);
    }

    function updateDots() {
        dotsContainer.innerHTML = '';
        const total = getTotalSlides();
        for (let i = 0; i < total; i++) {
            const dot = document.createElement('div');
            dot.className = `carousel-dot${i === currentSlide ? ' active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function getSlideWidth() {
        if (!track.children.length) return 0;
        const card = track.children[0];
        const gap = parseFloat(getComputedStyle(track).gap) || 24;
        return card.offsetWidth + gap;
    }

    function goToSlide(index) {
        currentSlide = Math.max(0, Math.min(index, getTotalSlides() - 1));
        const offset = -currentSlide * getSlideWidth();
        track.style.transform = `translateX(${offset}px)`;
        currentTranslate = offset;
        prevTranslate = offset;
        updateDots();
    }

    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    function touchStart(e) {
        isDragging = true;
        startPos = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        track.style.transition = 'none';
    }

    function touchMove(e) {
        if (!isDragging) return;
        const pos = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        currentTranslate = prevTranslate + (pos - startPos);
        track.style.transform = `translateX(${currentTranslate}px)`;
    }

    function touchEnd() {
        if (!isDragging) return;
        isDragging = false;
        track.style.transition = `transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)`;
        const moved = currentTranslate - prevTranslate;
        const threshold = getSlideWidth() / 4;

        if (Math.abs(moved) > threshold) {
            goToSlide(currentSlide + (moved < 0 ? 1 : -1));
        } else {
            goToSlide(currentSlide);
        }
    }

    track.addEventListener('mousedown', touchStart);
    track.addEventListener('mousemove', touchMove);
    track.addEventListener('mouseup', touchEnd);
    track.addEventListener('mouseleave', () => { if (isDragging) touchEnd(); });
    track.addEventListener('touchstart', touchStart, { passive: true });
    track.addEventListener('touchmove', touchMove, { passive: true });
    track.addEventListener('touchend', touchEnd);

    updateDots();
    window.addEventListener('resize', () => {
        goToSlide(Math.min(currentSlide, getTotalSlides() - 1));
    });

    // ═══════════════════════════════════════════
    // PROJECT MODAL
    // ═══════════════════════════════════════════
    const projectsData = {
        velopay: {
            title: 'VeloPay — Billetera Digital',
            desc: 'Plataforma fintech completa que permite a los usuarios gestionar su dinero de forma segura. Incluye autenticación robusta, transacciones en tiempo real, historial detallado y un chatbot con inteligencia artificial para soporte al usuario.',
            tags: ['Spring Boot', 'Firebase', 'PayPal API', 'Gemini AI'],
            features: [
                'Registro y autenticación segura con JWT',
                'Depósitos y retiros vía PayPal (producción)',
                'Transferencias P2P en tiempo real',
                'Chatbot IA integrado con Google Gemini',
                'Dashboard con estadísticas y gráficos',
                'Historial completo de transacciones'
            ],
            tech: ['Java', 'Spring Boot', 'Firebase Realtime DB', 'PayPal REST API', 'HTML/CSS/JS'],
            accent: 'var(--cyan)',
            icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 7h20"/><circle cx="5" cy="5" r="0.5" fill="currentColor"/><circle cx="7.5" cy="5" r="0.5" fill="currentColor"/><circle cx="10" cy="5" r="0.5" fill="currentColor"/><path d="M8 12l-3 3 3 3"/><path d="M16 12l3 3-3 3"/><path d="M13 11l-2 7"/></svg>`
        },
        inventario: {
            title: 'Sistema POS & Inventario',
            desc: 'Aplicación de escritorio profesional diseñada para negocios que necesitan control total sobre su inventario, ventas y punto de venta. Interfaz accesible optimizada para uso diario con reportes detallados y gestión de productos.',
            tags: ['JavaFX', 'SQLite', 'Desktop'],
            features: [
                'Gestión completa de productos y categorías',
                'Punto de Venta (POS) con registro rápido',
                'Control de stock con alertas de inventario bajo',
                'Reportes de ventas diarias, semanales y mensuales',
                'Importación masiva desde Excel',
                'Interfaz de alto contraste para accesibilidad'
            ],
            tech: ['Java', 'JavaFX', 'SQLite', 'Apache POI', 'CSS'],
            accent: 'var(--violet)',
            icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`
        },
        landing: {
            title: 'Landing Pages Corporativas',
            desc: 'Diseño y desarrollo de páginas de aterrizaje de alto impacto, optimizadas para conversión y posicionamiento SEO. Cada landing es única, responsive y construida con las mejores prácticas del desarrollo web moderno.',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'SEO'],
            features: [
                'Diseño responsive mobile-first',
                'Animaciones y micro-interacciones premium',
                'Optimización SEO (meta tags, schema, performance)',
                'Formularios de contacto funcionales',
                'Integración con analytics y tracking',
                'Velocidad de carga < 2 segundos'
            ],
            tech: ['HTML5', 'CSS3', 'JavaScript', 'AOS', 'Google Fonts'],
            accent: 'var(--emerald)',
            icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
        },
        apirest: {
            title: 'APIs RESTful & Microservicios',
            desc: 'Desarrollo de APIs robustas y escalables siguiendo las mejores prácticas de diseño REST. Arquitectura de microservicios que permite la integración flexible con cualquier frontend o servicio externo.',
            tags: ['Spring Boot', 'REST', 'JWT', 'Docker'],
            features: [
                'Endpoints RESTful con documentación Swagger',
                'Autenticación y autorización con JWT',
                'Validación de datos y manejo de errores',
                'Rate limiting y seguridad avanzada',
                'Integración con bases de datos SQL y NoSQL',
                'Despliegue con Docker y CI/CD'
            ],
            tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Firebase', 'Docker'],
            accent: 'var(--amber)',
            icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
        },
        dashboard: {
            title: 'Paneles de Administración',
            desc: 'Dashboards interactivos y modernos para la gestión centralizada de datos. Gráficos en tiempo real, tablas dinámicas y controles avanzados para tomar decisiones basadas en datos.',
            tags: ['React', 'Chart.js', 'Firebase', 'Material UI'],
            features: [
                'Gráficos interactivos en tiempo real',
                'Tablas con filtrado, ordenamiento y paginación',
                'Sistema de roles y permisos',
                'Exportación de reportes en PDF y Excel',
                'Notificaciones en tiempo real',
                'Tema oscuro/claro configurable'
            ],
            tech: ['JavaScript', 'Chart.js', 'Firebase', 'CSS Grid', 'REST API'],
            accent: 'var(--rose)',
            icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/><path d="M13 15h4"/><path d="M13 12h4"/></svg>`
        },
        ecommerce: {
            title: 'Plataforma E-Commerce',
            desc: 'Tiendas en línea completas con catálogo de productos, carrito de compras, pasarela de pagos y panel de administración. Diseñadas para ofrecer una experiencia de compra fluida y segura.',
            tags: ['Full-Stack', 'PayPal', 'Firebase', 'Responsive'],
            features: [
                'Catálogo de productos con categorías y filtros',
                'Carrito de compras con persistencia',
                'Checkout con múltiples métodos de pago',
                'Panel de administración para gestión de pedidos',
                'Notificaciones por email y WhatsApp',
                'Diseño responsive optimizado para conversión'
            ],
            tech: ['Spring Boot', 'Firebase', 'PayPal API', 'HTML/CSS/JS', 'Thymeleaf'],
            accent: 'var(--cyan)',
            icon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`
        }
    };

    const overlay = document.getElementById('project-modal-overlay');
    const modal = document.getElementById('project-modal');

    // Open modal from project cards
    document.querySelectorAll('.project-card[data-project]').forEach(card => {
        card.addEventListener('click', (e) => {
            const key = card.dataset.project;
            const data = projectsData[key];
            if (!data) return;
            openModal(data);
        });
    });

    function openModal(data) {
        // Header
        const header = modal.querySelector('.project-modal-header .project-placeholder');
        header.style.setProperty('--accent', data.accent);
        header.innerHTML = `${data.icon}<span>${data.title.split('—')[0].trim()}</span>`;

        // Body
        const body = modal.querySelector('.project-modal-body');
        body.innerHTML = `
            <div class="project-tags">
                ${data.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
            </div>
            <h3>${data.title}</h3>
            <p>${data.desc}</p>
            <span class="modal-features-title">// Características principales</span>
            <ul class="modal-features">
                ${data.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <span class="modal-features-title">// Stack utilizado</span>
            <div class="modal-tech">
                ${data.tech.map(t => `<span class="modal-tech-badge">${t}</span>`).join('')}
            </div>
        `;

        // Show
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    document.getElementById('modal-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    function closeModal() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ═══════════════════════════════════════════
    // SMOOTH SCROLL
    // ═══════════════════════════════════════════
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ═══════════════════════════════════════════
    // TILT EFFECT (desktop)
    // ═══════════════════════════════════════════
    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.service-card, .stack-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = ((y - rect.height / 2) / rect.height) * -5;
                const rotateY = ((x - rect.width / 2) / rect.width) * 5;
                card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ═══════════════════════════════════════════
    // GLOW CURSOR ON CONTACT
    // ═══════════════════════════════════════════
    const contactWrapper = document.querySelector('.contact-wrapper');
    if (contactWrapper) {
        contactWrapper.addEventListener('mousemove', (e) => {
            const rect = contactWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const glow = contactWrapper.querySelector('.contact-glow');
            if (glow) {
                glow.style.left = `${x}px`;
                glow.style.top = `${y - 250}px`;
                glow.style.transform = 'none';
            }
        });
    }

    // ═══════════════════════════════════════════
    // MAGNETIC BUTTON EFFECT
    // ═══════════════════════════════════════════
    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.btn-primary').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }
});
