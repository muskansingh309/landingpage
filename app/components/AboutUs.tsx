'use client';

import React, { useEffect, useRef } from 'react';
import './AboutUs.css';
import SecurityIcon from '@mui/icons-material/Security';
import BoltIcon from '@mui/icons-material/Bolt';
import GroupsIcon from '@mui/icons-material/Groups';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import BarChartIcon from '@mui/icons-material/BarChart';
import TradingViewWidget from './TradingViewWidget';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import NotificationsIcon from '@mui/icons-material/Notifications';

const AboutUs = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const platformRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const tradingPlatformRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGSAP = async () => {
      const gsapModule = await import('gsap');
      const ScrollTriggerModule = await import('gsap/ScrollTrigger');
      
      const gsap = gsapModule.default;
      const ScrollTrigger = ScrollTriggerModule.default;
      
      gsap.registerPlugin(ScrollTrigger);

      // Hero animation
      if (heroRef.current) {
        gsap.fromTo(heroRef.current.querySelectorAll('.about-badge, .about-title, .about-subtitle'),
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            stagger: 0.2,
            ease: 'power3.out'
          }
        );
      }

      // Stats counter animation
      if (statsRef.current) {
        gsap.fromTo(statsRef.current.querySelectorAll('.about-stat-item'),
          { opacity: 0, scale: 0.8 },
          { 
            opacity: 1, 
            scale: 1, 
            duration: 0.6, 
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // Platform showcase animation
      if (platformRef.current) {
        gsap.fromTo(platformRef.current.querySelector('.platform-content'),
          { opacity: 0, x: -80 },
          { 
            opacity: 1, 
            x: 0, 
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: platformRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
        gsap.fromTo(platformRef.current.querySelector('.video-frame'),
          { opacity: 0, x: 80, rotateY: -15 },
          { 
            opacity: 1, 
            x: 0, 
            rotateY: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: platformRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // Mobile showcase animation
      if (mobileRef.current) {
        gsap.fromTo(mobileRef.current.querySelector('.phone-mockup'),
          { opacity: 0, y: 100, scale: 0.9 },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mobileRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
        gsap.fromTo(mobileRef.current.querySelectorAll('.floating-card'),
          { opacity: 0, scale: 0 },
          { 
            opacity: 1, 
            scale: 1,
            duration: 0.6,
            stagger: 0.2,
            ease: 'back.out(1.7)',
            delay: 0.5,
            scrollTrigger: {
              trigger: mobileRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
        gsap.fromTo(mobileRef.current.querySelector('.mobile-content'),
          { opacity: 0, x: 80 },
          { 
            opacity: 1, 
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mobileRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // Values animation
      if (valuesRef.current) {
        gsap.fromTo(valuesRef.current.querySelectorAll('.value-card'),
          { opacity: 0, y: 60, rotateX: -15 },
          { 
            opacity: 1, 
            y: 0, 
            rotateX: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: valuesRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // Modern Trading Platform animation - Enhanced GSAP
      if (tradingPlatformRef.current) {
        // Main section fade in
        gsap.fromTo(tradingPlatformRef.current,
          { opacity: 0, y: 80 },
          { 
            opacity: 1, 
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tradingPlatformRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Section title animation with text reveal
        gsap.fromTo(tradingPlatformRef.current.querySelector('h2'),
          { opacity: 0, y: 50, scale: 0.95 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tradingPlatformRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Phone with hand - dramatic entrance
        gsap.fromTo(tradingPlatformRef.current.querySelector('.phone-wrap'),
          { opacity: 0, y: 150, scale: 0.8, rotateY: -20 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            rotateY: 0,
            duration: 1.5,
            delay: 0.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tradingPlatformRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Video overlay entrance
        gsap.fromTo(tradingPlatformRef.current.querySelector('.video-overlay'),
          { opacity: 0, scale: 0.9 },
          { 
            opacity: 1,
            scale: 1,
            duration: 1,
            delay: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: tradingPlatformRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // QR Box animation - slide in from left
        gsap.fromTo(tradingPlatformRef.current.querySelector('.qr-box'),
          { opacity: 0, x: -80, rotate: -10 },
          { 
            opacity: 1, 
            x: 0,
            rotate: 0,
            duration: 0.8,
            delay: 0.5,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: tradingPlatformRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Download info animation - slide in from right
        gsap.fromTo(tradingPlatformRef.current.querySelector('.download-info'),
          { opacity: 0, x: 80 },
          { 
            opacity: 1, 
            x: 0,
            duration: 0.8,
            delay: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tradingPlatformRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Floating animation for phone on scroll
        gsap.to(tradingPlatformRef.current.querySelector('.phone-wrap'), {
          y: -20,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }

      // Timeline animation
      if (timelineRef.current) {
        gsap.fromTo(timelineRef.current.querySelectorAll('.timeline-item'),
          { opacity: 0, x: (i: number) => i % 2 === 0 ? -60 : 60 },
          { 
            opacity: 1, 
            x: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // Team animation
      if (teamRef.current) {
        gsap.fromTo(teamRef.current.querySelectorAll('.team-card'),
          { opacity: 0, y: 50, scale: 0.9 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: teamRef.current,
              start: 'top 70%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }

      // CTA animation
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { opacity: 0, scale: 0.95 },
          { 
            opacity: 1, 
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 80%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      }
    };

    loadGSAP();
  }, []);

  const stats = [
    { value: '80M+', label: 'Active Traders' },
    { value: '150+', label: 'Countries' },
    { value: '10+', label: 'Years Experience' },
    { value: '$50B+', label: 'Trading Volume' }
  ];

  const values = [
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: 'Trust & Security',
      description: 'Your security is our top priority. We use bank-level encryption and are fully licensed and regulated.'
    },
    {
      icon: <BoltIcon sx={{ fontSize: 40 }} />,
      title: 'Innovation',
      description: 'We continuously improve our platform with cutting-edge technology and user-focused features.'
    },
    {
      icon: <GroupsIcon sx={{ fontSize: 40 }} />,
      title: 'Community',
      description: 'Join a global community of traders. We support each other and grow together.'
    },
    {
      icon: <SchoolIcon sx={{ fontSize: 40 }} />,
      title: 'Education',
      description: 'We believe in empowering traders with knowledge through free educational resources.'
    }
  ];

  const milestones = [
    { year: '2014', title: 'Company Founded', description: 'Uptrender was established with a vision to democratize trading.' },
    { year: '2016', title: 'Mobile App Launch', description: 'Launched our first mobile trading app for iOS and Android.' },
    { year: '2018', title: '10M Users', description: 'Reached 10 million registered users worldwide.' },
    { year: '2020', title: 'Platform 2.0', description: 'Complete platform redesign with advanced features.' },
    { year: '2022', title: '50M Users', description: 'Growing community reached 50 million traders.' },
    { year: '2024', title: 'AI Trading Tools', description: 'Introduced AI-powered trading signals and analytics.' }
  ];

  const team = [
    { name: 'Sarah Chen', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face' },
    { name: 'Michael Roberts', role: 'CTO', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face' },
    { name: 'Emma Williams', role: 'Head of Trading', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face' },
    { name: 'David Kim', role: 'Head of Security', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face' }
  ];

  return (
    <section className="about-section">
      {/* Background with Chart */}
      <div className="about-bg">
        <div className="about-blob about-blob-1"></div>
        <div className="about-blob about-blob-2"></div>
        <div className="chart-bg-container">
          <TradingViewWidget />
        </div>
        <div className="candlestick-pattern"></div>
      </div>

      {/* Hero */}
      <div className="about-hero" ref={heroRef}>
        <span className="about-badge">About Us</span>
        <h1 className="about-title">
          Empowering Traders<br />
          <span className="highlight">Around the World</span>
        </h1>
        <p className="about-subtitle">
          We're on a mission to make trading accessible, transparent, and profitable for everyone. 
          Since 2014, we've been building tools that help millions achieve their financial goals.
        </p>
      </div>

      {/* Stats */}
      <div className="about-stats" ref={statsRef}>
        {stats.map((stat, index) => (
          <div key={index} className="about-stat-item">
            <span className="about-stat-value">{stat.value}</span>
            <span className="about-stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Modern Platform Section */}
      <div className="platform-showcase" ref={platformRef}>
        <div className="platform-content">
          <h2>Experience Our <span className="highlight">Modern Platform</span></h2>
          <p>
            Trade smarter with our award-winning platform. Designed for both beginners and professionals, 
            our interface combines powerful features with intuitive usability.
          </p>
          <ul className="platform-features">
            <li>
              <CheckCircleIcon sx={{ fontSize: 20, color: '#0ea5e9' }} />
              Real-time market data & charts
            </li>
            <li>
              <CheckCircleIcon sx={{ fontSize: 20, color: '#0ea5e9' }} />
              One-click trading execution
            </li>
            <li>
              <CheckCircleIcon sx={{ fontSize: 20, color: '#0ea5e9' }} />
              Advanced risk management tools
            </li>
            <li>
              <CheckCircleIcon sx={{ fontSize: 20, color: '#0ea5e9' }} />
              Customizable trading interface
            </li>
          </ul>
        </div>
        <div className="platform-video-container">
          <div className="video-frame">
            <div className="video-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <video className="platform-video" autoPlay loop muted playsInline>
              <source src="/dashboardvideo.mov" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>

      {/* Mobile App Section */}
      <div className="mobile-showcase" ref={mobileRef}>
        <div className="mobile-visual">
          <div className="phone-mockup">
            <div className="phone-notch"></div>
            <video className="phone-video" autoPlay loop muted playsInline>
              <source src="/mobile.mov" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
         <div className="floating-card card-1">
  <span className="card-icon">
    <AutoGraphIcon />
  </span>
  <span className="card-text">+12.5% Profit</span>
</div>

<div className="floating-card card-2">
  <span className="card-icon">
    <NotificationsIcon />
  </span>
  <span className="card-text">Trade Alert!</span>
</div>

        </div>
        <div className="mobile-content">
          <h2>Trade <span className="highlight">On the Go</span></h2>
          <p>
            Never miss a trading opportunity. Our mobile app brings the full power of our platform 
            to your fingertips, wherever you are.
          </p>
          <div className="app-features">
            <div className="app-feature">
              <div className="feature-icon">
                <RocketLaunchIcon sx={{ fontSize: 24, color: '#0ea5e9' }} />
              </div>
              <div>
                <h4>Lightning Fast</h4>
                <p>Execute trades in milliseconds</p>
              </div>
            </div>
            <div className="app-feature">
              <div className="feature-icon">
                <NotificationsActiveIcon sx={{ fontSize: 24, color: '#0ea5e9' }} />
              </div>
              <div>
                <h4>Smart Alerts</h4>
                <p>Custom notifications for your trades</p>
              </div>
            </div>
            <div className="app-feature">
              <div className="feature-icon">
                <BarChartIcon sx={{ fontSize: 24, color: '#0ea5e9' }} />
              </div>
              <div>
                <h4>Full Analytics</h4>
                <p>Track your performance anywhere</p>
              </div>
            </div>
          </div>
          <div className="app-download">
            <a href="#" className="download-btn ios">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div>
                <span className="small">Download on the</span>
                <span className="big">App Store</span>
              </div>
            </a>
            <a href="#" className="download-btn android">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23L12 13.77 20.82 23 22 21.82 12 11.59 2 21.82 3.18 23zM12 11.59L22 1.36 20.82.18 12 9.41 3.18.18 2 1.36 12 11.59z"/>
              </svg>
              <div>
                <span className="small">GET IT ON</span>
                <span className="big">Google Play</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="values-section" ref={valuesRef}>
        <h2>Our <span className="highlight">Core Values</span></h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <div className="value-icon">{value.icon}</div>
              <h4>{value.title}</h4>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </div>


      {/* Modern Trading Platform Section */}
            <section className="platform-section2">
              <div className="chart-background">
                <TradingViewWidget />
              </div>
              <h2>Modern trading platform</h2>
       
       <div className="phone-box">
      
              <div className="platform-inner">
                <div className="qr-box">
                  <div className="qr-inner">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-5 0h2v2h-2v-2zm2 2h3v2h-3v-2zm-2 2h2v2h-2v-2zm5 0h2v2h-2v-2zm-3 2h3v2h-3v-2zm-2 2h2v2h-2v-2zm5 0h2v2h-2v-2z"/>
                    </svg>
                  </div>
                </div>
                <div className="download-info">
                  <p>Your financial future</p>
                  <p>is in your hands</p>
                  <a href="#" className="download-link">Download app now
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
      
              <div className="phone-download-row">
                <div className="phone-wrap">
                  <img src="/hand.png" alt="Hand holding phone with trading app" className="phone-img" />
                  <div className="video-overlay">
                    <video autoPlay loop muted playsInline>
                      <source src="/chart.mov" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </div>
              </div>
            </section>

      {/* Timeline */}
      <div className="timeline-section" ref={timelineRef}>
        <h2>Our <span className="highlight">Journey</span></h2>
        <div className="timeline">
          {milestones.map((milestone, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-content">
                <span className="timeline-year">{milestone.year}</span>
                <h4>{milestone.title}</h4>
                <p>{milestone.description}</p>
              </div>
              <div className="timeline-dot"></div>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </div>

      {/* Team */}
      <div className="team-section" ref={teamRef}>
        <h2>Meet Our <span className="highlight">Leadership</span></h2>
        <p className="team-subtitle">The passionate people behind Uptrender</p>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-image">
                <img src={member.image} alt={member.name} />
              </div>
              <h4>{member.name}</h4>
              <p>{member.role}</p>
              <div className="team-socials">
                <a href="#" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                </a>
                <a href="#" aria-label="Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.93.07 4.28 4.28 0 004 2.98 8.521 8.521 0 01-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New CTA Style */}
      <div className="about-cta-new" ref={ctaRef}>
        <div className="cta-glow"></div>
        <div className="cta-content">
          <div className="cta-badge">🚀 Start Trading Today</div>
          <h2>Ready to Join <span className="highlight">80 Million+</span> Traders?</h2>
          <p>Create your free account in minutes and start your trading journey with the most trusted platform worldwide.</p>
          <div className="cta-buttons-new">
            <button className="cta-primary-btn">
              <span>Create Free Account</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
            <button className="cta-secondary-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
              </svg>
              <span>Talk to Us</span>
            </button>
          </div>
          <div className="cta-trust">
            <div className="trust-item">
              <CheckCircleIcon sx={{ fontSize: 18, color: '#10b981' }} />
              <span>No credit card required</span>
            </div>
            <div className="trust-item">
              <CheckCircleIcon sx={{ fontSize: 18, color: '#10b981' }} />
              <span>Free demo account</span>
            </div>
            <div className="trust-item">
              <CheckCircleIcon sx={{ fontSize: 18, color: '#10b981' }} />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
