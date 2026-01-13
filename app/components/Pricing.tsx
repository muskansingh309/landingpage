'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import './Pricing.css';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGSAP = async () => {
      const gsapModule = await import('gsap');
      const ScrollTriggerModule = await import('gsap/ScrollTrigger');
      
      const gsap = gsapModule.default;
      const ScrollTrigger = ScrollTriggerModule.default;
      
      gsap.registerPlugin(ScrollTrigger);

      // Hero animation with timeline
      if (heroRef.current) {
        const heroTimeline = gsap.timeline();
        heroTimeline.fromTo(heroRef.current.querySelector('.pricing-badge'),
          { opacity: 0, y: 30, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
        )
        .fromTo(heroRef.current.querySelector('.pricing-title'),
          { opacity: 0, y: 50, clipPath: 'inset(100% 0% 0% 0%)' },
          { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(heroRef.current.querySelector('.pricing-subtitle'),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(heroRef.current.querySelector('.pricing-toggle'),
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.3'
        );
      }

      // Pricing cards animation with stagger
      if (cardsRef.current) {
        gsap.fromTo(cardsRef.current.querySelectorAll('.pricing-card'),
          { opacity: 0, y: 100, scale: 0.9, rotateX: -15 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.9, 
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Add hover animations to pricing cards
        cardsRef.current.querySelectorAll('.pricing-card').forEach((card) => {
          card.addEventListener('mouseenter', () => {
            gsap.to(card, { 
              y: -15, 
              scale: 1.03, 
              boxShadow: '0 30px 60px rgba(56, 189, 248, 0.25)',
              duration: 0.4,
              ease: 'power2.out'
            });
          });
          card.addEventListener('mouseleave', () => {
            gsap.to(card, { 
              y: 0, 
              scale: 1, 
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
              duration: 0.4,
              ease: 'power2.out'
            });
          });
        });
      }

      // Features strip animation
      if (featuresRef.current) {
        gsap.fromTo(featuresRef.current.querySelectorAll('.feature-item'),
          { opacity: 0, y: 40, scale: 0.9 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 0.6, 
            stagger: 0.1,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: featuresRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Comparison table animation
      if (comparisonRef.current) {
        gsap.fromTo(comparisonRef.current,
          { opacity: 0, y: 60 },
          { 
            opacity: 1, 
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: comparisonRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Animate table rows
        gsap.fromTo(comparisonRef.current.querySelectorAll('tbody tr'),
          { opacity: 0, x: -30 },
          { 
            opacity: 1, 
            x: 0,
            duration: 0.5, 
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: comparisonRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // FAQ animation
      if (faqRef.current) {
        gsap.fromTo(faqRef.current.querySelectorAll('.faq-item'),
          { opacity: 0, y: 50, scale: 0.95 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 0.6, 
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: faqRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // CTA animation
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { opacity: 0, y: 60, scale: 0.95 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    };

    loadGSAP();
  }, []);

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for beginners exploring trading',
      price: isAnnual ? 0 : 0,
      period: 'Forever free',
      popular: false,
      features: [
        'Demo account with $10,000',
        'Basic trading tools',
        'Email support',
        'Educational resources',
        'Mobile app access',
        '10+ trading assets'
      ],
      cta: 'Get Started Free',
      ctaStyle: 'secondary'
    },
    {
      name: 'Standard',
      description: 'For active traders ready to grow',
      price: isAnnual ? 99 : 10,
      period: isAnnual ? '/year' : 'min deposit',
      popular: true,
      features: [
        'Everything in Starter',
        'Up to 92% profitability',
        '50+ trading assets',
        'Priority support',
        'Trading signals',
        'Risk-free trades (3)',
        'Personal manager'
      ],
      cta: 'Start Trading',
      ctaStyle: 'primary'
    },
    {
      name: 'VIP',
      description: 'Maximum benefits for serious traders',
      price: isAnnual ? 499 : 2000,
      period: isAnnual ? '/year' : 'min deposit',
      popular: false,
      features: [
        'Everything in Standard',
        'Up to 93% profitability',
        '100+ trading assets',
        'Dedicated account manager',
        'Exclusive strategies',
        'Risk-free trades (10)',
        'Priority withdrawals',
        'VIP webinars'
      ],
      cta: 'Go VIP',
      ctaStyle: 'primary'
    }
  ];

  const faqs = [
    {
      question: 'What is the minimum deposit?',
      answer: 'You can start trading with as little as $10. Our platform is designed to be accessible for traders at all levels.'
    },
    {
      question: 'Can I change my plan later?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. The changes will take effect immediately.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Absolutely! Every new user gets access to a demo account with $10,000 virtual funds to practice risk-free.'
    },
    {
      question: 'How do risk-free trades work?',
      answer: 'Risk-free trades allow you to trade without losing your investment. If your trade loses, we refund the trade amount back to your account.'
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept credit/debit cards, bank transfers, e-wallets (PayPal, Skrill, Neteller), and cryptocurrencies.'
    },
    {
      question: 'How fast are withdrawals?',
      answer: 'Most withdrawal requests are processed within 1-3 business days. VIP members enjoy priority processing.'
    }
  ];

  const features = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      title: 'Secure Platform',
      description: 'Bank-level encryption and security protocols'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: '24/7 Trading',
      description: 'Trade anytime with round-the-clock support'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
        </svg>
      ),
      title: 'Fast Withdrawals',
      description: 'Get your profits quickly and easily'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
      ),
      title: 'Free Education',
      description: 'Learn trading with expert-led courses'
    }
  ];

  return (
    <section className="pricing-section">
      {/* Background */}
      <div className="pricing-bg">
        <div className="pricing-blob pricing-blob-1"></div>
        <div className="pricing-blob pricing-blob-2"></div>
        <div className="pricing-circle"></div>
      </div>

      {/* Hero */}
      <div className="pricing-hero" ref={heroRef}>
        <span className="pricing-badge">Pricing</span>
        <h1 className="pricing-title">
          Simple, Transparent<br />
          <span className="highlight">Pricing</span>
        </h1>
        <p className="pricing-subtitle">
          Choose the plan that fits your trading goals. No hidden fees, no surprises.
        </p>

        {/* Toggle */}
        <div className="pricing-toggle">
          <span className={!isAnnual ? 'active' : ''}>Deposit Based</span>
          <button 
            className={`toggle-btn ${isAnnual ? 'active' : ''}`}
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Toggle pricing"
          >
            <span className="toggle-knob"></span>
          </button>
          <span className={isAnnual ? 'active' : ''}>
            Annual
            <span className="save-badge">Save 20%</span>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="pricing-cards" ref={cardsRef}>
        {plans.map((plan, index) => (
          <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && <span className="popular-badge">Most Popular</span>}
            <h3 className="plan-name">{plan.name}</h3>
            <p className="plan-description">{plan.description}</p>
            <div className="plan-price">
              <span className="currency">$</span>
              <span className="amount">{plan.price}</span>
              <span className="period">{plan.period}</span>
            </div>
            <ul className="plan-features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button className={`plan-cta ${plan.ctaStyle}`}>{plan.cta}</button>
          </div>
        ))}
      </div>

      {/* Features Strip */}
      <div className="features-strip" ref={featuresRef}>
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <div className="feature-icon">{feature.icon}</div>
            <div className="feature-text">
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      <div className="comparison-section" ref={comparisonRef}>
        <h2>Compare <span className="highlight">Plans</span></h2>
        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Starter</th>
                <th className="highlight-col">Standard</th>
                <th>VIP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Minimum Deposit</td>
                <td>$0 (Demo)</td>
                <td className="highlight-col">$10</td>
                <td>$2,000</td>
              </tr>
              <tr>
                <td>Max Profitability</td>
                <td>—</td>
                <td className="highlight-col">92%</td>
                <td>93%</td>
              </tr>
              <tr>
                <td>Trading Assets</td>
                <td>10+</td>
                <td className="highlight-col">50+</td>
                <td>100+</td>
              </tr>
              <tr>
                <td>Risk-free Trades</td>
                <td>—</td>
                <td className="highlight-col">3/month</td>
                <td>10/month</td>
              </tr>
              <tr>
                <td>Personal Manager</td>
                <td>—</td>
                <td className="highlight-col">✓</td>
                <td>Dedicated</td>
              </tr>
              <tr>
                <td>Priority Withdrawals</td>
                <td>—</td>
                <td className="highlight-col">—</td>
                <td>✓</td>
              </tr>
              <tr>
                <td>VIP Webinars</td>
                <td>—</td>
                <td className="highlight-col">—</td>
                <td>✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="pricing-faq" ref={faqRef}>
        <h2>Frequently Asked <span className="highlight">Questions</span></h2>
        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <h4>{faq.question}</h4>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="pricing-cta" ref={ctaRef}>
        <h2>Ready to Start Your Trading Journey?</h2>
        <p>Join over 80 million traders worldwide</p>
        <div className="cta-buttons">
          <button className="cta-btn-primary">Create Free Account</button>
          <Link href="/services" className="cta-btn-secondary">Explore Services</Link>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
