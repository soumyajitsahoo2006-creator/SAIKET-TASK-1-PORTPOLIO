/**
 * Soumyajit Sahoo Portfolio Script
 * Interactive Elements, Dynamic Project Rendering, and Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONFIGURATION & DATA ---
    const projects = [
        {
            id: 1,
            title: "Lumino Dashboard",
            category: "WEB APP",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
            description: "A high-performance analytics dashboard with real-time data visualization.",
            tech: ["React", "Typescript", "D3.js", "Tailwind"],
            link: "#"
        },
        {
            id: 2,
            title: "Aura Commerce",
            category: "E-COMMERCE",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
            description: "Minimalist fashion store with headless architecture and fast checkout.",
            tech: ["Next.js", "Shopify", "Stripe", "Framer Motion"],
            link: "#"
        },
        {
            id: 3,
            title: "NexTask Mobile",
            category: "MOBILE APP",
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1000",
            description: "Cross-platform productivity app for managing complex workflows.",
            tech: ["React Native", "Firebase", "Redux", "Node.js"],
            link: "#"
        },
        {
            id: 4,
            title: "CryptoOrbit",
            category: "FINTECH",
            image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=1000",
            description: "Decentralized wallet tracker with multi-chain support and alerts.",
            tech: ["Vue.js", "Ethers.js", "Web3", "SCSS"],
            link: "#"
        }
    ];

    // --- 2. RENDER PROJECTS ---
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
        projectsGrid.innerHTML = projects.map((project, index) => `
            <div class="project-card group relative p-4 bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden hover:bg-white/10 transition-all duration-700 hover:-translate-y-2 reveal" style="transition-delay: ${index * 100}ms; transform-style: preserve-3d;">
                <div class="relative w-full aspect-[4/3] rounded-[2.2rem] overflow-hidden">
                    <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110">
                    <div class="project-overlay absolute inset-0 bg-primary/90 flex flex-col items-center justify-center p-10 text-center opacity-0 transition-opacity duration-500" style="transform: translateZ(30px);">
                        <h3 class="text-white text-3xl font-black font-outfit mb-4">${project.title}</h3>
                        <p class="text-white/90 text-sm mb-8 leading-relaxed">${project.description}</p>
                        <a href="${project.link}" class="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary text-xl hover:scale-110 transition-transform">
                            <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                </div>
                <div class="p-8" style="transform: translateZ(20px);">
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-primary text-[10px] font-black tracking-widest uppercase">${project.category}</span>
                        <div class="flex gap-2">
                            ${project.tech.slice(0, 2).map(t => `<span class="text-gray-500 text-[8px] font-bold border border-white/10 px-2 py-1 rounded-full uppercase">${t}</span>`).join('')}
                        </div>
                    </div>
                    <h3 class="text-white text-2xl font-bold font-outfit mb-2">${project.title}</h3>
                </div>
            </div>
        `).join('');

        // Apply 3D Tilt Effect on mouse move
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                const tiltX = (y / (rect.height / 2)) * -10; // Max 10 degrees tilt
                const tiltY = (x / (rect.width / 2)) * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
                card.style.transition = 'transform 0.1s ease';
            });
            
            card.addEventListener('mouseleave', () => {
                // Reset tilt
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
                // Restore transition duration for normal hover out
                setTimeout(() => {
                    card.style.transition = 'all 0.7s ease';
                }, 100);
            });
        });
    }

    // --- 3. CUSTOM CURSOR & PARALLAX MOUSE MOVE ---
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursor-dot');
    const parallaxElements = document.querySelectorAll('.parallax-mouse');
    
    if (cursor && cursorDot) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let cursorX = mouseX;
        let cursorY = mouseY;

        // Optimized mouse move listener
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Show glow on first move
            const glow = document.getElementById('mouse-glow');
            if (glow) {
                glow.style.opacity = '1';
                glow.style.transform = `translate(${mouseX - 300}px, ${mouseY - 300}px)`;
            }

            // Dot follows cursor completely instantly
            cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
            
            // Hero parallax objects effect
            if (parallaxElements.length > 0) {
                const centerX = window.innerWidth / 2;
                const centerY = window.innerHeight / 2;
                const moveX = (mouseX - centerX) * 0.03;
                const moveY = (mouseY - centerY) * 0.03;
                
                parallaxElements.forEach(el => {
                    const speed = parseFloat(el.getAttribute('data-speed')) || 1;
                    el.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
                });
            }
        });

        // Loop for the main smooth cursor
        const animateCursor = () => {
            // Apply linear interpolation to create a smooth lag effect
            const distX = mouseX - cursorX;
            const distY = mouseY - cursorY;
            
            cursorX += distX * 0.15; // Smoothness setting
            cursorY += distY * 0.15;
            
            cursor.style.transform = `translate(${cursorX - 16}px, ${cursorY - 16}px)`;
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Interactive states for links, buttons
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, .skill-card, .project-card, .cursor-pointer');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        });
    }

    // --- 4. NAVIGATION LOGIC ---
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Sticky Navbar & Background Reveal
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Mobile Menu Toggle
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('translate-x-full');
            document.body.classList.toggle('overflow-hidden');
            menuBtn.classList.toggle('nav-open');
        });
    }

    // Close menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.classList.remove('overflow-hidden');
            menuBtn.classList.remove('nav-open');
        });
    });

    // --- 5. REVEAL ANIMATIONS (Intersection Observer) ---
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    // Apply reveal to sections and specific elements
    document.querySelectorAll('section, .reveal, #about .lg\\:w-1\\/2, #projects h2').forEach(el => {
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // --- 6. SMOOTH SCROLL FOR NAV LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 7. CONTACT FORM SIMULATION ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner animate-spin"></i> SENDING...';
            submitBtn.classList.add('opacity-50', 'pointer-events-none');

            // Simulate API Call
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> MESSAGE SENT!';
                submitBtn.classList.remove('bg-primary');
                submitBtn.classList.add('bg-green-500');
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('bg-green-500', 'opacity-50', 'pointer-events-none');
                    submitBtn.classList.add('bg-primary');
                }, 3000);
            }, 2000);
        });
    }
    
    // Final Polish: Typing Effect for Hero (Manual)
    const typingText = document.getElementById('typing-text');
    if (typingText) {
        const roles = ["Developer", "Creative Designer", "Tech Explorer", "Coffee Addict"];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                typingText.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                typingText.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 150;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typeSpeed = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 1000);
    }
});