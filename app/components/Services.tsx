'use client';

import React, { useEffect, useRef } from 'react';
import './Services.css';
import TradingViewWidget from './TradingViewWidget';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import DiamondIcon from '@mui/icons-material/Diamond';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';
import SchoolIcon from '@mui/icons-material/School';

const Services = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesGridRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const platformsRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGSAP = async () => {
      const gsapModule = await import('gsap');
      const ScrollTriggerModule = await import('gsap/ScrollTrigger');
      
      const gsap = gsapModule.default;
      const ScrollTrigger = ScrollTriggerModule.default;
      
      gsap.registerPlugin(ScrollTrigger);

      // Hero animation with stagger effect
      if (heroRef.current) {
        const heroTimeline = gsap.timeline();
        heroTimeline.fromTo(heroRef.current.querySelector('.services-badge'),
          { opacity: 0, y: 30, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
        )
        .fromTo(heroRef.current.querySelector('.services-title'),
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(heroRef.current.querySelector('.services-subtitle'),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );
      }

      // Stats bar animation with counter effect
      const statsSection = document.querySelector('.services-stats');
      if (statsSection) {
        gsap.fromTo(statsSection,
          { opacity: 0, y: 50, scale: 0.95 },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsSection,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
        
        gsap.fromTo(statsSection.querySelectorAll('.stat-item'),
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0,
            duration: 0.5, 
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsSection,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Services grid animation with 3D tilt effect
      if (servicesGridRef.current) {
        gsap.fromTo(servicesGridRef.current.querySelectorAll('.service-card'),
          { opacity: 0, y: 80, rotateX: -15, scale: 0.9 },
          { 
            opacity: 1, 
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.8, 
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: servicesGridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Add hover animations to service cards
        servicesGridRef.current.querySelectorAll('.service-card').forEach((card) => {
          card.addEventListener('mouseenter', () => {
            gsap.to(card, { 
              y: -10, 
              scale: 1.02, 
              boxShadow: '0 25px 50px rgba(56, 189, 248, 0.2)',
              duration: 0.3 
            });
          });
          card.addEventListener('mouseleave', () => {
            gsap.to(card, { 
              y: 0, 
              scale: 1, 
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
              duration: 0.3 
            });
          });
        });
      }

      // Process steps animation with scale bounce
      if (processRef.current) {
        gsap.fromTo(processRef.current.querySelectorAll('.process-step'),
          { opacity: 0, scale: 0.7, y: 50 },
          { 
            opacity: 1, 
            scale: 1,
            y: 0,
            duration: 0.7, 
            stagger: 0.2,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Animate connectors
        gsap.fromTo(processRef.current.querySelectorAll('.step-connector'),
          { scaleX: 0, opacity: 0 },
          { 
            scaleX: 1, 
            opacity: 1,
            duration: 0.5,
            stagger: 0.3,
            delay: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Platforms animation with slide effect
      if (platformsRef.current) {
        gsap.fromTo(platformsRef.current.querySelectorAll('.platform-card'),
          { opacity: 0, x: (i: number) => i % 2 === 0 ? -60 : 60, rotateY: 10 },
          { 
            opacity: 1, 
            x: 0,
            rotateY: 0,
            duration: 0.9, 
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: platformsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // FAQ animation with accordion effect
      if (faqRef.current) {
        gsap.fromTo(faqRef.current.querySelectorAll('.faq-item'),
          { opacity: 0, y: 40, scale: 0.95 },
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

      // CTA section animation
      const ctaSection = document.querySelector('.services-cta');
      if (ctaSection) {
        gsap.fromTo(ctaSection,
          { opacity: 0, y: 60, scale: 0.95 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaSection,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Why choose us section
      const whySection = document.querySelector('.why-choose-us');
      if (whySection) {
        gsap.fromTo(whySection.querySelectorAll('.why-card'),
          { opacity: 0, y: 50, rotateX: -10 },
          { 
            opacity: 1, 
            y: 0,
            rotateX: 0,
            duration: 0.7, 
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: whySection,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    };

    loadGSAP();
  }, []);

  const services = [
    {
      id: 1,
      icon: <ShowChartIcon sx={{ fontSize: 48 }} />,
      title: 'Fixed Time Trading',
      description: 'Trade with predetermined expiration times. Know your potential profit before you open a trade.',
      features: ['5 second to 3 hours duration', 'Up to 93% profitability', 'Minimum $1 trade amount'],
      color: 'blue'
    },
    {
      id: 2,
      icon: <CurrencyExchangeIcon sx={{ fontSize: 48 }} />,
      title: 'Forex Trading',
      description: 'Access the world\'s largest financial market with competitive spreads and leverage.',
      features: ['50+ currency pairs', 'Tight spreads from 0.1 pips', 'Leverage up to 1:500'],
      color: 'sky'
    },
    {
      id: 3,
      icon: <AccountBalanceIcon sx={{ fontSize: 48 }} />,
      title: 'Stocks Trading',
      description: 'Invest in top global companies. Trade shares of leading corporations worldwide.',
      features: ['100+ stocks available', 'Real-time quotes', 'Fractional shares'],
      color: 'blue'
    },
    {
      id: 4,
      icon: <DiamondIcon sx={{ fontSize: 48 }} />,
      title: 'Commodities',
      description: 'Trade gold, silver, oil and other commodities. Diversify your portfolio with hard assets.',
      features: ['Precious metals', 'Energy commodities', 'Agricultural products'],
      color: 'sky'
    },
    {
      id: 5,
      icon: <CurrencyBitcoinIcon sx={{ fontSize: 48 }} />,
      title: 'Cryptocurrency',
      description: 'Trade Bitcoin, Ethereum and other cryptocurrencies. Join the digital asset revolution.',
      features: ['10+ cryptocurrencies', '24/7 trading', 'Competitive spreads'],
      color: 'sky'
    },
    {
      id: 6,
      icon: <SchoolIcon sx={{ fontSize: 48 }} />,
      title: 'Education & Training',
      description: 'Learn trading from experts. Access comprehensive courses, webinars, and tutorials.',
      features: ['Video tutorials', 'Live webinars', 'Trading strategies'],
      color: 'blue'
    }
  ];

  const stats = [
    { value: '100+', label: 'Trading Assets' },
    { value: '24/7', label: 'Customer Support' },
    { value: '93%', label: 'Max Profitability' },
    { value: '$10', label: 'Minimum Deposit' }
  ];

  return (
    <section id="services" className="services-section">
      {/* TradingView Chart Background */}
      <div className="services-chart-bg">
        <TradingViewWidget />
      </div>

      {/* Background Elements */}
      <div className="services-bg">
        <div className="services-blob services-blob-1"></div>
        <div className="services-blob services-blob-2"></div>
        <div className="services-blob services-blob-3"></div>
        <div className="services-circle"></div>
      </div>

      {/* Hero Area */}
      <div className="services-hero" ref={heroRef}>
        <span className="services-badge">Our Services</span>
        <h1 className="services-title">
          Trading Solutions<br />
          <span className="highlight">Designed for You</span>
        </h1>
        <p className="services-subtitle">
          Discover our comprehensive suite of trading services designed to help you 
          achieve your financial goals with confidence and security.
        </p>
      </div>

      {/* Stats Bar */}
      <div className="services-stats">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Services Grid */}
      <div className="services-grid" ref={servicesGridRef}>
        {services.map((service) => (
          <div key={service.id} className={`service-card service-card-${service.color}`}>
            <div className="service-icon">
              {service.icon}
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
            <ul className="service-features">
              {service.features.map((feature, idx) => (
                <li key={idx}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <a href="#" className="service-link">
              Learn more
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="services-cta">
        <div className="cta-content">
          <h2>Ready to Start Trading?</h2>
          <p>Join millions of traders worldwide and start your journey to financial freedom today.</p>
          <div className="cta-buttons">
            <button className="cta-btn-primary">Start Trading Now</button>
            <button className="cta-btn-secondary">Open Demo Account</button>
          </div>
        </div>
        <div className="cta-visual">
          <div className="cta-phone">
            <div className="phone-screen">
              <div className="phone-chart">
                <div className="chart-bar" style={{ height: '40%' }}></div>
                <div className="chart-bar" style={{ height: '60%' }}></div>
                <div className="chart-bar" style={{ height: '45%' }}></div>
                <div className="chart-bar" style={{ height: '80%' }}></div>
                <div className="chart-bar" style={{ height: '55%' }}></div>
                <div className="chart-bar" style={{ height: '70%' }}></div>
                <div className="chart-bar" style={{ height: '90%' }}></div>
              </div>
              <div className="phone-indicator">+12.5%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="why-choose-us">
        <h2>Why Choose <span className="highlight">Uptrender</span>?</h2>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
            </div>
            <h4>Licensed & Regulated</h4>
            <p>Trade with a fully licensed and regulated broker for complete peace of mind.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <h4>Fast Execution</h4>
            <p>Lightning-fast trade execution with minimal slippage and best prices.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4>Quick Withdrawals</h4>
            <p>Withdraw your profits quickly with multiple payment options available.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            </div>
            <h4>Expert Support</h4>
            <p>24/7 multilingual support team ready to assist you anytime.</p>
          </div>
        </div>
      </div>

      {/* Trading Process Section */}
      <div className="trading-process" ref={processRef}>
        <h2>How It <span className="highlight">Works</span></h2>
        <p className="process-subtitle">Start trading in just 3 simple steps</p>
        <div className="process-steps">
          <div className="process-step">
            <div className="step-number">1</div>
            <div className="step-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <h4>Create Account</h4>
            <p>Sign up in less than 2 minutes. No paperwork, no hassle.</p>
          </div>
          <div className="step-connector"></div>
          <div className="process-step">
            <div className="step-number">2</div>
            <div className="step-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
              </svg>
            </div>
            <h4>Make a Deposit</h4>
            <p>Fund your account starting from just $10 using any payment method.</p>
          </div>
          <div className="step-connector"></div>
          <div className="process-step">
            <div className="step-number">3</div>
            <div className="step-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
              </svg>
            </div>
            <h4>Start Trading</h4>
            <p>Choose an asset, set your trade amount, and start earning!</p>
          </div>
        </div>
      </div>

      {/* Trading Platforms Section */}
      <div className="platforms-section">
        <h2>Trade <span className="highlight">Anywhere</span></h2>
        <p className="platforms-subtitle">Access markets from any device, anytime</p>
        <div className="platforms-grid">
          <div className="platform-card">
            <div className="platform-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
              </svg>
            </div>
            <h4>Web Platform</h4>
            <p>Trade directly from your browser with no downloads required.</p>
            <a href="#" className="platform-link">Open Web App →</a>
          </div>
          <div className="platform-card">
            <div className="platform-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
              </svg>
            </div>
            <h4>Mobile App</h4>
            <p>Trade on the go with our powerful iOS and Android apps.</p>
            <div className="app-badges">
              <span className="app-badge">iOS</span>
              <span className="app-badge">Android</span>
            </div>
          </div>
          <div className="platform-card">
            <div className="platform-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
              </svg>
            </div>
            <h4>Desktop App</h4>
            <p>Professional trading terminal for Windows and macOS.</p>
            <a href="#" className="platform-link">Download Now →</a>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="services-faq">
        <h2>Frequently Asked <span className="highlight">Questions</span></h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>What is the minimum deposit?</h4>
            <p>You can start trading with as little as $10. This makes our platform accessible to traders of all levels.</p>
          </div>
          <div className="faq-item">
            <h4>How long do withdrawals take?</h4>
            <p>Most withdrawal requests are processed within 1-3 business days, depending on your payment method.</p>
          </div>
          <div className="faq-item">
            <h4>Is there a demo account?</h4>
            <p>Yes! You can practice with a free demo account loaded with $10,000 virtual funds.</p>
          </div>
          <div className="faq-item">
            <h4>What assets can I trade?</h4>
            <p>Trade 100+ assets including forex pairs, stocks, commodities, and cryptocurrencies.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
