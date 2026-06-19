// global.js
// Handles: Speed & Performance, WhatsApp, Animations, Sold Badges

document.addEventListener('DOMContentLoaded', () => {
    
    // FIX 2 & 9: Consolidated Global FAB
    const fabContainer = document.createElement('div');
    fabContainer.className = 'fixed bottom-[90px] right-[20px] flex flex-col items-center gap-3 z-50 fab-container transition-opacity duration-300';
    fabContainer.id = 'global-fab';
    
    // Determine link based on device
    const waLink = isMobile ? 'whatsapp://send?phone=917666599676' : 'https://web.whatsapp.com/send?phone=917666599676';

    fabContainer.innerHTML = `
        <a href="tel:+917666599676" class="fab-call bg-[#0A1628] text-[#C9A84C] w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform flex-shrink-0" aria-label="Call Now" title="Call Now">
            <span class="material-symbols-outlined text-[20px]">call</span>
        </a>
        <div class="bg-[#C9A84C] text-[#0A1628] w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 active:scale-95 transition-transform flex-shrink-0" id="fab-main-btn" aria-label="WhatsApp / Contact">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.385 0 0 5.386 0 12.032c0 2.127.553 4.195 1.603 6.01L.034 23.955l6.059-1.59c1.761.944 3.753 1.442 5.938 1.442 6.647 0 12.033-5.385 12.033-12.031S18.678 0 12.031 0zm0 21.84c-1.802 0-3.565-.483-5.11-1.4l-.367-.217-3.797.996.997-3.798-.217-.367c-.917-1.545-1.4-3.308-1.4-5.11 0-5.56 4.52-10.08 10.08-10.08 5.56 0 10.08 4.52 10.08 10.08 0 5.56-4.52 10.08-10.08 10.08zm5.534-7.551c-.303-.152-1.796-.886-2.073-.988-.278-.101-.48-.152-.682.152-.202.303-.784.988-.96 1.19-.177.202-.354.228-.657.076-1.516-.763-2.63-1.47-3.64-3.19-.177-.303.092-.28.39-.877.101-.202.05-.38-.025-.532-.076-.152-.682-1.644-.934-2.251-.247-.594-.499-.514-.682-.524-.177-.01-.38-.01-.582-.01-.202 0-.53.076-.808.38-.278.303-1.06 1.037-1.06 2.528 0 1.49 1.086 2.933 1.238 3.136.152.202 2.138 3.262 5.176 4.57 1.93.827 2.684.886 3.593.76 1.01-.14 2.224-.91 2.54-1.79.315-.88.315-1.64.215-1.79-.101-.152-.38-.253-.682-.405z"/></svg>
        </div>
    `;
    document.body.appendChild(fabContainer);

    const fabMainBtn = document.getElementById('fab-main-btn');
    fabMainBtn.addEventListener('click', (e) => {
        // If it's already active, go to WhatsApp
        if(fabContainer.classList.contains('active')) {
            window.open(waLink, '_blank');
            fabContainer.classList.remove('active');
        } else {
            // Expand to show call button
            fabContainer.classList.add('active');
            e.stopPropagation(); // prevent immediate close
        }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if(!fabContainer.contains(e.target)) {
            fabContainer.classList.remove('active');
        }
    });

    // FIX 9: Hide FAB on property-details.html before scroll
    if (window.location.pathname.includes('property-details.html')) {
        fabContainer.style.opacity = '0';
        fabContainer.style.pointerEvents = 'none';
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                fabContainer.style.opacity = '1';
                fabContainer.style.pointerEvents = 'auto';
            } else {
                fabContainer.style.opacity = '0';
                fabContainer.style.pointerEvents = 'none';
                fabContainer.classList.remove('active');
            }
        });
    }

    // Feature 10 & 12: Speed & Performance - Lazy load images and skeletons
    document.documentElement.style.scrollBehavior = 'smooth';
    // Rule 18: WhatsApp dynamic URLs
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    document.querySelectorAll('a[href*="whatsapp.com"]').forEach(link => {
        if(isMobile) {
            link.href = link.href.replace('https://web.whatsapp.com/send?', 'whatsapp://send?');
        }
    });

    
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.getAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        // Add skeleton effect if not already present
        if (!img.classList.contains('skeleton')) {
            img.classList.add('skeleton');
        }
        if (img.complete) {
            img.classList.remove('skeleton');
        } else {
            img.addEventListener('load', () => {
                img.classList.remove('skeleton');
            });
        }
    });

    

    // Scroll Fade In Animation (CHANGE 4)
    const observerOptions = { threshold: 0.1 };
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(child => {
        revealObserver.observe(child);
    });

    // Number Counter Animation (CHANGE 5)
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const el = entry.target;
                const targetVal = parseInt(el.getAttribute('data-value'));
                const suffix = el.getAttribute('data-suffix') || '';
                let startTime = null;
                const duration = 2000;
                
                function countUp(timestamp) {
                    if(!startTime) startTime = timestamp;
                    const progress = timestamp - startTime;
                    const easeOut = 1 - Math.pow(1 - Math.min(progress / duration, 1), 3);
                    const current = Math.floor(easeOut * targetVal);
                    el.innerText = current + suffix;
                    if(progress < duration) {
                        requestAnimationFrame(countUp);
                    } else {
                        el.innerText = targetVal + suffix;
                    }
                }
                requestAnimationFrame(countUp);
                observer.unobserve(el);
            }
        });
    });

    document.querySelectorAll('.counter-val').forEach(counter => {
        counterObserver.observe(counter);
    });

    );


    // Rule 7: Testimonials mobile swipeable carousel dots
    const carousel = document.getElementById('testimonial-carousel');
    const dots = document.querySelectorAll('#testimonial-dots div');
    if(carousel && dots.length > 0) {
        let activeIdx = 0;
        carousel.addEventListener('scroll', () => {
            const width = carousel.offsetWidth;
            activeIdx = Math.round(carousel.scrollLeft / width);
            dots.forEach((dot, i) => {
                dot.className = i === activeIdx ? 'w-2.5 h-2.5 rounded-full bg-[#C9A84C] transition-colors' : 'w-2.5 h-2.5 rounded-full bg-gray-300 transition-colors';
            });
        });
        // Auto advance every 4 seconds
        setInterval(() => {
            if(window.innerWidth < 768) {
                activeIdx = (activeIdx + 1) % dots.length;
                carousel.scrollTo({left: activeIdx * carousel.offsetWidth, behavior: 'smooth'});
            }
        }, 4000);
    }
