// ========================================
// LUMEN — CALM FOCUS LANDING PAGE
// ========================================

// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ========================================
// HERO SECTION — THREE.JS + GSAP
// ========================================

function initHero() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
        canvas: canvas,
        antialias: true,
        alpha: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 5;

    // Create soft geometry
    const geometry = new THREE.IcosahedronGeometry(1.5, 1);
    const material = new THREE.MeshPhongMaterial({
        color: 0x444444,
        wireframe: false,
        flatShading: true,
        transparent: true,
        opacity: 0.3
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.3);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Animation loop
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        
        if (!prefersReducedMotion) {
            time += 0.0006;
            
            // Slow, breathing rotation
            mesh.rotation.x = Math.sin(time) * 0.15;
            mesh.rotation.y = Math.cos(time) * 0.15;
            
            // Subtle camera drift
            camera.position.x = Math.sin(time * 0.4) * 0.08;
            camera.position.y = Math.cos(time * 0.25) * 0.08;
        }
        
        renderer.render(scene, camera);
    }
    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Hero content animation
    if (!prefersReducedMotion) {
        gsap.to('.hero-content', {
            opacity: 1,
            y: 0,
            duration: 2.8,
            ease: 'power1.out',
            delay: 0.8
        });

        gsap.to('.scroll-indicator', {
            opacity: 0.4,
            duration: 2.5,
            ease: 'power1.out',
            delay: 3
        });
    } else {
        document.querySelector('.hero-content').style.opacity = '1';
        document.querySelector('.scroll-indicator').style.opacity = '0.5';
    }
}

// ========================================
// TRUST SECTION — FRAMER MOTION STYLE
// ========================================

function initTrust() {
    if (prefersReducedMotion) {
        document.querySelectorAll('.trust-statement').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const statements = document.querySelectorAll('.trust-statement');
    
    statements.forEach((statement, index) => {
        gsap.to(statement, {
            opacity: 1,
            y: 0,
            duration: 2,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: statement,
                start: 'top 80%',
                end: 'bottom 60%',
                toggleActions: 'play none none none'
            },
            delay: index * 0.25
        });
    });
}

// ========================================
// PROBLEM SECTION — SCROLL TRIGGER
// ========================================

function initProblem() {
    if (prefersReducedMotion) {
        document.querySelectorAll('.problem-statement').forEach((el, i) => {
            if (i === 0) {
                el.style.opacity = '1';
            }
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const statements = document.querySelectorAll('.problem-statement');
    const section = document.querySelector('.problem-section');
    
    statements.forEach((statement, index) => {
        const start = index * 25;
        const end = start + 25;
        
        gsap.fromTo(statement,
            { opacity: 0 },
            {
                opacity: 1,
                scrollTrigger: {
                    trigger: section,
                    start: `${start}% top`,
                    end: `${end - 10}% top`,
                    scrub: 2,
                    toggleActions: 'play none none reverse'
                }
            }
        );
        
        gsap.to(statement, {
            opacity: 0,
            scrollTrigger: {
                trigger: section,
                start: `${end - 10}% top`,
                end: `${end}% top`,
                scrub: 2
            }
        });
    });
}

// ========================================
// SOLUTION SECTION — RELIEF ANIMATION
// ========================================

function initSolution() {
    if (prefersReducedMotion) {
        document.querySelector('.solution-title').style.opacity = '1';
        document.querySelectorAll('.solution-content p').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.solution-title', {
        opacity: 1,
        duration: 2.5,
        ease: 'power1.out',
        scrollTrigger: {
            trigger: '.solution-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    const paragraphs = document.querySelectorAll('.solution-content p');
    
    paragraphs.forEach((p, index) => {
        gsap.to(p, {
            opacity: 1,
            y: 0,
            duration: 2.2,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: '.solution-content',
                start: 'top 70%',
                toggleActions: 'play none none none'
            },
            delay: index * 0.4
        });
    });
}

// ========================================
// PRINCIPLES SECTION
// ========================================

function initPrinciples() {
    if (prefersReducedMotion) {
        document.querySelectorAll('.principle').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const principles = document.querySelectorAll('.principle');
    
    principles.forEach((principle, index) => {
        gsap.to(principle, {
            opacity: 1,
            y: 0,
            duration: 2,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: principle,
                start: 'top 75%',
                toggleActions: 'play none none none'
            },
            delay: index * 0.3
        });
    });
}

// ========================================
// SIGNATURE INTERACTIVE MOMENT
// ========================================

function initInteractive() {
    const canvas = document.getElementById('interactive-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 8;

    // Create multiple soft spheres
    const spheres = [];
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    
    for (let i = 0; i < 5; i++) {
        const material = new THREE.MeshPhongMaterial({
            color: new THREE.Color().setHSL(0, 0, 0.15 + i * 0.05),
            wireframe: false,
            flatShading: false,
            transparent: true,
            opacity: 0.28
        });
        
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 4
        );
        sphere.userData.basePosition = sphere.position.clone();
        spheres.push(sphere);
        scene.add(sphere);
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 0.4);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Mouse interaction
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    
    if (!prefersReducedMotion) {
        document.addEventListener('mousemove', (event) => {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        });
    }

    // Animation
    function animate() {
        requestAnimationFrame(animate);
        
        if (!prefersReducedMotion) {
            // Smooth mouse following with inertia
            target.x += (mouse.x - target.x) * 0.03;
            target.y += (mouse.y - target.y) * 0.03;
            
            spheres.forEach((sphere, i) => {
                const factor = (i + 1) * 0.25;
                sphere.position.x = sphere.userData.basePosition.x + target.x * factor;
                sphere.position.y = sphere.userData.basePosition.y + target.y * factor;
            });
        }
        
        renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Label animation
    if (!prefersReducedMotion) {
        gsap.to('.interactive-label', {
            opacity: 0.5,
            duration: 2.5,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: '.interactive-section',
                start: 'top 70%',
                toggleActions: 'play none none none'
            }
        });
    } else {
        document.querySelector('.interactive-label').style.opacity = '0.5';
    }
}

// ========================================
// CTA SECTION
// ========================================

function initCTA() {
    if (prefersReducedMotion) {
        document.querySelector('.cta-title').style.opacity = '1';
        document.querySelector('.waitlist-form').style.opacity = '1';
        document.querySelector('.cta-note').style.opacity = '1';
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: '.cta-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    timeline
        .to('.cta-title', {
            opacity: 1,
            duration: 2.5,
            ease: 'power1.out'
        })
        .to('.waitlist-form', {
            opacity: 1,
            duration: 2,
            ease: 'power1.out'
        }, '-=1.2')
        .to('.cta-note', {
            opacity: 1,
            duration: 1.5,
            ease: 'power1.out'
        }, '-=0.8');
}

// ========================================
// FORM HANDLING
// ========================================

function initForm() {
    const form = document.getElementById('waitlist-form');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = form.querySelector('input[type="email"]').value;
        const button = form.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = 'Joining...';
        button.disabled = true;
        
        // Simulate API call (replace with actual endpoint)
        setTimeout(() => {
            button.textContent = 'Welcome to LUMEN';
            
            setTimeout(() => {
                form.reset();
                button.textContent = originalText;
                button.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// ========================================
// LAZY LOAD FOR PERFORMANCE
// ========================================

function lazyLoadSections() {
    const observerOptions = {
        root: null,
        rootMargin: '50px',
        threshold: 0.01
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target.id;
                
                if (section === 'interactive' && !entry.target.dataset.loaded) {
                    initInteractive();
                    entry.target.dataset.loaded = 'true';
                }
            }
        });
    }, observerOptions);

    const interactiveSection = document.getElementById('interactive');
    if (interactiveSection) {
        observer.observe(interactiveSection);
    }
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all sections
    initHero();
    initTrust();
    initProblem();
    initSolution();
    initPrinciples();
    initCTA();
    initForm();
    lazyLoadSections();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ========================================
// PERFORMANCE MONITORING
// ========================================

// Log performance metrics in development
if (window.location.hostname === 'localhost') {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
        }, 0);
    });
}
