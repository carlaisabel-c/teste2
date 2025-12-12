// ========== TRIBUNAL DIGITAL - SCRIPT.JS COMPLETO ==========
// Nova Navegação: Home > Sobre > Conhecimento > Depoimentos > Blog > Contato > FAQ

// ========== MOBILE MENU ==========
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const body = document.body;

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');
        mobileToggle.textContent = isActive ? '✕' : '☰';
        body.classList.toggle('nav-open', isActive);
    });
}

// ========== HEADER SCROLL EFFECT ==========
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ========== HERO CAROUSEL AUTO-PLAY ==========
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

if (slides.length > 0) {
    slides[currentSlide].classList.add('active');
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 6000);
}

// ========== RESPONSIVE CAROUSEL FUNCTIONALITY (MOBILE-ONLY) ==========
class MobileCarousel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.items = Array.from(this.container.children);
        if (this.items.length === 0) return;

        this.indicatorsContainer = document.querySelector(`.carousel-indicators[data-carousel="${containerId}"]`);
        this.currentIndex = 0;
        this.autoPlayTimer = null;
        
        this.init();
    }

    init() {
        this.createIndicators();
        this.setupControls();
        this.setupInteractionObserver();
        this.startAutoPlay();
    }

    setupControls() {
        const prevBtn = document.querySelector(`.carousel-prev[data-carousel="${this.container.id}"]`);
        const nextBtn = document.querySelector(`.carousel-next[data-carousel="${this.container.id}"]`);

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.prev();
                this.resetAutoPlay();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.next();
                this.resetAutoPlay();
            });
        }
    }

    prev() {
        const targetIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
        this.scrollToItem(targetIndex);
    }

    next() {
        const targetIndex = (this.currentIndex + 1) % this.items.length;
        this.scrollToItem(targetIndex);
    }

    scrollToItem(index) {
        const item = this.items[index];
        if (item) {
            const scrollLeft = item.offsetLeft - this.container.offsetLeft;
            this.container.scrollTo({
                left: scrollLeft,
                behavior: 'smooth'
            });
        }
    }

    createIndicators() {
        if (!this.indicatorsContainer) return;
        
        this.indicatorsContainer.innerHTML = '';
        this.items.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            
            dot.addEventListener('click', () => {
                this.scrollToItem(index);
                this.resetAutoPlay();
            });
            this.indicatorsContainer.appendChild(dot);
        });
        
        this.indicators = this.indicatorsContainer.querySelectorAll('.carousel-dot');
    }

    setupInteractionObserver() {
        this.container.addEventListener('touchstart', () => this.stopAutoPlay(), { once: true });

        let scrollTimer;
        this.container.addEventListener('scroll', () => {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(() => {
                this.updateActiveIndicator();
                this.resetAutoPlay();
            }, 150);
        });
    }
    
    updateActiveIndicator() {
        const scrollLeft = this.container.scrollLeft;
        const containerWidth = this.container.offsetWidth;

        let closestIndex = 0;
        let minDistance = Infinity;

        this.items.forEach((item, index) => {
            const itemCenter = item.offsetLeft - this.container.offsetLeft + item.offsetWidth / 2;
            const containerCenter = scrollLeft + containerWidth / 2;
            const distance = Math.abs(itemCenter - containerCenter);

            if (distance < minDistance) {
                minDistance = distance;
                closestIndex = index;
            }
        });

        if (this.currentIndex !== closestIndex) {
            this.currentIndex = closestIndex;
            this.updateIndicators();
        }
    }

    updateIndicators() {
        if (this.indicators) {
            this.indicators.forEach((dot, index) => {
                dot.classList.toggle('active', index === this.currentIndex);
            });
        }
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayTimer = setInterval(() => {
            this.next();
        }, 5000);
    }

    stopAutoPlay() {
        if (this.autoPlayTimer) {
            clearInterval(this.autoPlayTimer);
            this.autoPlayTimer = null;
        }
    }

    resetAutoPlay() {
        this.stopAutoPlay();
        setTimeout(() => this.startAutoPlay(), 8000);
    }
}

// ========== INITIALIZE CAROUSELS ==========
let mobileCarousels = [];

function initCarousels() {
    mobileCarousels.forEach(c => c.stopAutoPlay());
    mobileCarousels = [];
    
    if (window.innerWidth <= 767) {
        mobileCarousels.push(new MobileCarousel('insightsCarousel'));
        mobileCarousels.push(new MobileCarousel('testimonialsCarousel'));
    }
}

initCarousels();
window.addEventListener('resize', initCarousels);

// ========== FAQ ACCORDION ==========
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    if (question) {
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(i => {
                if (i !== item) {
                    i.classList.remove('active');
                }
            });
            
            item.classList.toggle('active', !isActive);
        });
    }
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileToggle) mobileToggle.textContent = '☰';
                body.classList.remove('nav-open');
            }
            
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== FORM SUBMISSION ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! Nossa equipe entrará em contato em até 2 horas úteis.');
        contactForm.reset();
    });
}

// ========== TOUCH EFFECTS FOR MOBILE ==========
function addTouchEffects(selector) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
        let touchActive = false;
        element.addEventListener('touchstart', function() {
            touchActive = true;
            setTimeout(() => {
                if(touchActive) this.classList.add('touch-active');
            }, 100);
        });
        
        element.addEventListener('touchmove', function() {
            touchActive = false;
            this.classList.remove('touch-active');
        });

        element.addEventListener('touchend', function() {
            touchActive = false;
            this.classList.remove('touch-active');
        });
        
        element.addEventListener('touchcancel', function() {
            touchActive = false;
            this.classList.remove('touch-active');
        });
    });
}

addTouchEffects('.insight-card');
addTouchEffects('.testimonial-card');
addTouchEffects('.article-card');
addTouchEffects('.faq-item');
addTouchEffects('.contact-item');

// ========== CANVAS ANIMATIONS & RESIZE HANDLING ==========
const canvases = document.querySelectorAll('.section-animation, .hero-animation, #aboutVisualCanvas');

function resizeAllCanvases() {
    canvases.forEach(canvas => {
        if (canvas) {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }
    });
    initCarousels();
}

resizeAllCanvases();

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeAllCanvases, 250);
}, { passive: true });

// ========== HERO ANIMATION: Balança da Justiça com Documentos ==========
const heroCanvas = document.getElementById('heroCanvas');
if (heroCanvas && heroCanvas.getContext) {
    const heroCtx = heroCanvas.getContext('2d');

    class Scale {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.swingAngle = 0;
            this.swingSpeed = 0.008;
            this.baseY = y;
        }

        update() {
            this.swingAngle += this.swingSpeed;
            this.y = this.baseY + Math.sin(this.swingAngle * 2) * 3;
        }

        draw(ctx) {
            const centerX = this.x;
            const centerY = this.y;
            const swing = Math.sin(this.swingAngle) * 0.08;
            
            ctx.strokeStyle = 'rgba(201, 169, 97, 0.6)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY + 80);
            ctx.lineTo(centerX, centerY - 40);
            ctx.stroke();
            
            const beamLength = 120;
            ctx.save();
            ctx.translate(centerX, centerY - 40);
            ctx.rotate(swing);
            ctx.beginPath();
            ctx.moveTo(-beamLength, 0);
            ctx.lineTo(beamLength, 0);
            ctx.stroke();
            
            [-beamLength + 20, beamLength - 20].forEach(side => {
                ctx.beginPath();
                ctx.moveTo(side, 0);
                ctx.lineTo(side, 50);
                ctx.stroke();
                
                ctx.beginPath();
                ctx.ellipse(side, 55, 30, 5, 0, 0, Math.PI * 2);
                ctx.stroke();
            });
            
            ctx.restore();
            
            ctx.beginPath();
            ctx.arc(centerX, centerY - 40, 8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(201, 169, 97, 0.6)';
            ctx.fill();
        }
    }

    class Document {
        constructor(x, y, size) {
            this.x = x;
            this.y = y;
            this.size = size;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.01;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = 0.15 + Math.random() * 0.15;
        }

        update(w, h) {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;

            if (this.x < -this.size) this.x = w + this.size;
            if (this.x > w + this.size) this.x = -this.size;
            if (this.y < -this.size) this.y = h + this.size;
            if (this.y > h + this.size) this.y = -this.size;
        }

        draw(ctx) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.strokeStyle = `rgba(201, 169, 97, ${this.opacity})`;
            ctx.lineWidth = 1.5;
            
            ctx.beginPath();
            ctx.rect(-this.size/2, -this.size/2, this.size, this.size * 1.3);
            ctx.stroke();
            
            for (let i = 0; i < 4; i++) {
                ctx.beginPath();
                ctx.moveTo(-this.size/3, -this.size/4 + i * this.size/6);
                ctx.lineTo(this.size/3, -this.size/4 + i * this.size/6);
                ctx.stroke();
            }
            
            ctx.restore();
        }
    }

    let scale = new Scale(heroCanvas.width / 2, heroCanvas.height / 2);
    let documents = [];

    function createDocuments() {
        const screenSize = window.innerWidth;
        const count = screenSize <= 767 ? 8 : screenSize <= 991 ? 12 : 18;
        documents = Array.from({ length: count }, () => 
            new Document(
                Math.random() * heroCanvas.width,
                Math.random() * heroCanvas.height,
                screenSize <= 767 ? 15 + Math.random() * 15 : 20 + Math.random() * 25
            )
        );
    }

    function animateHero() {
        if (!heroCanvas) return;
        heroCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
        
        documents.forEach(doc => {
            doc.update(heroCanvas.width, heroCanvas.height);
            doc.draw(heroCtx);
        });
        
        scale.update();
        scale.draw(heroCtx);
        
        requestAnimationFrame(animateHero);
    }
    
    window.addEventListener('resize', () => {
        scale = new Scale(heroCanvas.width / 2, heroCanvas.height / 2);
        createDocuments();
    });

    createDocuments();
    animateHero();
}

// ========== SIMPLE PARTICLE ANIMATION CLASS ==========
class SimpleParticle {
    constructor(x, y, canvas) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.canvas = canvas;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = this.canvas.width;
        if (this.x > this.canvas.width) this.x = 0;
        if (this.y < 0) this.y = this.canvas.height;
        if (this.y > this.canvas.height) this.y = 0;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 169, 97, ${this.opacity})`;
        ctx.fill();
    }
}

// ========== PARTICLE ANIMATION INITIALIZER ==========
function initParticleAnimation(canvasId, count = 20) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !canvas.getContext) return;
    
    const ctx = canvas.getContext('2d');
    let particles = Array.from({ length: count }, () => new SimpleParticle(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        canvas
    ));

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw(ctx);
        });
        requestAnimationFrame(animate);
    }

    animate();
}

// ========== CONNECTION NETWORK ANIMATION ==========
class ConnectionNetwork {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.nodes = [];
        this.createNodes();
        this.animate();
    }

    createNodes() {
        const nodeCount = window.innerWidth <= 767 ? 15 : 25;
        this.nodes = Array.from({ length: nodeCount }, () => ({
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            size: 1.5 + Math.random() * 2
        }));
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            if (node.x < 0 || node.x > this.canvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > this.canvas.height) node.vy *= -1;
        });

        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dist = Math.hypot(
                    this.nodes[i].x - this.nodes[j].x,
                    this.nodes[i].y - this.nodes[j].y
                );
                if (dist < 100) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
                    this.ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 100) * 0.3})`;
                    this.ctx.stroke();
                }
            }
        }

        this.nodes.forEach(node => {
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(201, 169, 97, 0.8)';
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ========== INITIALIZE ABOUT VISUAL CANVAS ==========
if (document.getElementById('aboutVisualCanvas')) {
    const aboutVisualCanvas = document.getElementById('aboutVisualCanvas');
    new ConnectionNetwork(aboutVisualCanvas);
}

// ========== INITIALIZE ALL SECTION ANIMATIONS ==========
const animationCanvases = [
    'aboutCanvas',
    'insightsCanvas',
    'testimonialsCanvas',
    'blogCanvas',
    'contactCanvas',
    'faqCanvas',
    'blogArticlesCanvas'
];

animationCanvases.forEach(canvasId => {
    if (document.getElementById(canvasId)) {
        initParticleAnimation(canvasId, Math.floor(Math.random() * 10) + 15);
    }
});

// ========== CONSOLE LOG ==========
console.log('✓ Tribunal Digital - Todos os scripts carregados com sucesso!');
console.log('✓ Navegação: Home > Sobre > Conhecimento > Depoimentos > Blog > Contato > FAQ');
console.log('✓ Funcionalidades ativas: Menu Mobile, Carrosséis, FAQ, Animações');