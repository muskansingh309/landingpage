'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const useGSAPAnimations = () => {
  useEffect(() => {
    // Make sure we're on client side
    if (typeof window === 'undefined') return;

    // Register plugin
    gsap.registerPlugin(ScrollTrigger);

    // Set default ease
    gsap.defaults({ ease: 'power3.out' });

    // ====== MODERN TRADING PLATFORM SECTION ======
    // Phone and hand animation - slower and smoother
    gsap.fromTo('.phone-wrap', 
      { 
        y: 100, 
        opacity: 0,
        scale: 0.8,
        rotateY: -15
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateY: 0,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.platform-section',
          start: 'top 80%',
          end: 'top 30%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // QR Box animation
    gsap.fromTo('.qr-box',
      { x: -50, opacity: 0, scale: 0.9 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        delay: 0.3,
        scrollTrigger: {
          trigger: '.platform-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Download info animation
    gsap.fromTo('.download-info',
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.5,
        scrollTrigger: {
          trigger: '.platform-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== DISCOVER SECTION ======
    gsap.fromTo('.discover-title',
      { 
        y: 80, 
        opacity: 0,
        scale: 0.95
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.discover-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Animate highlight words with glow effect
    gsap.fromTo('.discover-title .highlight',
      {
        color: '#000',
        textShadow: '0 0 0px rgba(14, 165, 233, 0)'
      },
      {
        color: '#0ea5e9',
        textShadow: '0 0 30px rgba(14, 165, 233, 0.4)',
        duration: 1.2,
        stagger: 0.3,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '.discover-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== RISK FREE SECTION ======
    // Demo card - slide in from left with rotation
    gsap.fromTo('.demo-card',
      { 
        x: -100, 
        opacity: 0,
        rotateY: 10
      },
      {
        x: 0,
        opacity: 1,
        rotateY: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.risk-free-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Risk cards - staggered animation
    gsap.fromTo('.risk-card',
      { 
        y: 80, 
        opacity: 0,
        scale: 0.9
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.risk-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== AMOUNT SECTION ======
    gsap.fromTo('.amount-card',
      { 
        y: 60, 
        opacity: 0,
        scale: 0.95
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        scrollTrigger: {
          trigger: '.amount-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== REGULATION SECTION ======
    // Title animation
    gsap.fromTo('.regulation-section h2',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.regulation-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Badges staggered
    gsap.fromTo('.badge-icon',
      { 
        y: 30, 
        opacity: 0,
        scale: 0.8
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.regulation-badges',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Regulation logo - enhanced reveal: 3D swoop + bounce + sheen pulse, plus gentle parallax
    const regSelector = '.regulation-logo img';
    const regTL = gsap.timeline({
      scrollTrigger: {
        trigger: '.regulation-section',
        start: 'top 80%',
        toggleActions: 'play reverse play reverse'
      }
    });

    regTL.fromTo(
      regSelector,
      {
        // start above the viewport and move down into place
        y: -80,
        opacity: 0,
        scale: 0.86,
        rotateY: 25,
        filter: 'blur(8px)'
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateY: 0,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'back.out(1.2)'
      }
    );

    // Small bounce to settle the logo
    regTL.to(regSelector, { scale: 1.03, duration: 0.25, ease: 'power1.out' });
    regTL.to(regSelector, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.6)' });

    // Sheen/pulse effect (brief)
    regTL.to(regSelector, { filter: 'drop-shadow(0 35px 70px rgba(14,165,233,0.12))', duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '-=0.6');

    // gentle scroll-linked parallax (very subtle)
    // parallax: gentle downward movement while scrolling
    gsap.to(regSelector, {
      y: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.regulation-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6
      }
    });

    // ====== CONFIDENT TRADING SECTION ======
    gsap.fromTo('.confident-section h2',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.confident-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Confident cards - staggered with different directions
    const confidentCards = document.querySelectorAll('.confident-card');
    confidentCards.forEach((card, index) => {
      const direction = index % 2 === 0 ? -50 : 50;
      gsap.fromTo(card,
        { 
          x: direction, 
          y: 40,
          opacity: 0,
          scale: 0.9
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: '.confident-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // ====== WITHDRAWAL SECTION ======
    gsap.fromTo('.withdrawal-section h1',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.withdrawal-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Payment cards carousel animation
    gsap.fromTo('.payment-card',
      { 
        y: 50, 
        opacity: 0,
        scale: 0.8
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.payment-cards-carousel',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== SMOOTH TRADING SECTION ======
    gsap.fromTo('.smooth-trading-section h2',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.smooth-trading-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Smooth cards with rotation effect
    gsap.fromTo('.smooth-card',
      { 
        y: 60, 
        opacity: 0,
        rotateX: 15,
        scale: 0.9
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.smooth-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== GLOBAL SECTION ======
    // Globe background parallax
    gsap.fromTo('.globe-background img',
      { 
        scale: 0.8, 
        opacity: 0,
        y: 50
      },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: '.global-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Title
    gsap.fromTo('.global-section h2',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: '.global-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Avatars - bouncing entrance
    gsap.fromTo('.avatar',
      { 
        y: 40, 
        opacity: 0,
        scale: 0
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.avatar-row',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== TESTIMONIALS SECTION ======
    // Main section title/content fade in
    gsap.fromTo('.testimonials-section',
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Testimonial card - slide from left
    gsap.fromTo('.testimonial-card',
      { 
        x: -80, 
        opacity: 0,
        rotateY: 10
      },
      {
        x: 0,
        opacity: 1,
        rotateY: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Years card - slide from right
    gsap.fromTo('.years-card',
      { 
        x: 80, 
        opacity: 0,
        rotateY: -10
      },
      {
        x: 0,
        opacity: 1,
        rotateY: 0,
        duration: 1,
        delay: 0.2,
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Awards carousel items
    gsap.fromTo('.award',
      { 
        y: 30, 
        opacity: 0,
        scale: 0.9
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.05,
        scrollTrigger: {
          trigger: '.awards-carousel',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== FOOTER ======
    gsap.fromTo('.footer',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // ====== FLOATING/PARALLAX EFFECTS ======
    // Add subtle parallax to images
    gsap.utils.toArray('.risk-card-image img, .smooth-visual img').forEach((img: any) => {
      gsap.to(img, {
        y: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    });

    // Cleanup function
    return () => {
      try {
        // kill any remaining ScrollTriggers and tweens we created
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        gsap.killTweensOf('.regulation-logo');
        gsap.killTweensOf('.regulation-logo img');
        gsap.killTweensOf('.risk-card-image img, .smooth-visual img');
      } catch (e) {
        // swallow errors during unmount
      }
    };


  }, []);
};

export default useGSAPAnimations;
