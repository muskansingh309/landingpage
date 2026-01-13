'use client';

import React, { useState, useEffect, useRef } from 'react';
import './ContactUs.css';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const ContactUs = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const infoGridRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
        heroTimeline.fromTo(heroRef.current.querySelector('.contact-badge'),
          { opacity: 0, y: 30, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
        )
        .fromTo(heroRef.current.querySelector('.contact-title'),
          { opacity: 0, y: 60, clipPath: 'inset(100% 0% 0% 0%)' },
          { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(heroRef.current.querySelector('.contact-subtitle'),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );
      }

      // Info cards animation with bounce
      if (infoGridRef.current) {
        gsap.fromTo(infoGridRef.current.querySelectorAll('.contact-info-card'),
          { opacity: 0, y: 60, scale: 0.85, rotateY: -15 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            rotateY: 0,
            duration: 0.7, 
            stagger: 0.12,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: infoGridRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Add hover animations
        infoGridRef.current.querySelectorAll('.contact-info-card').forEach((card) => {
          card.addEventListener('mouseenter', () => {
            gsap.to(card, { 
              y: -10, 
              scale: 1.05, 
              boxShadow: '0 20px 50px rgba(14, 165, 233, 0.2)',
              duration: 0.3 
            });
          });
          card.addEventListener('mouseleave', () => {
            gsap.to(card, { 
              y: 0, 
              scale: 1, 
              boxShadow: '0 4px 25px rgba(14, 165, 233, 0.08)',
              duration: 0.3 
            });
          });
        });
      }

      // Form animation - slide in from left
      if (formRef.current) {
        gsap.fromTo(formRef.current,
          { opacity: 0, x: -80, rotateY: 10 },
          { 
            opacity: 1, 
            x: 0,
            rotateY: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Animate form elements
        gsap.fromTo(formRef.current.querySelectorAll('.form-group'),
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            delay: 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Sidebar animation - slide in from right
      if (sidebarRef.current) {
        gsap.fromTo(sidebarRef.current,
          { opacity: 0, x: 80 },
          { 
            opacity: 1, 
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sidebarRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        gsap.fromTo(sidebarRef.current.children,
          { opacity: 0, y: 40, scale: 0.95 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sidebarRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // FAQ animation with accordion effect
      if (faqRef.current) {
        gsap.fromTo(faqRef.current.querySelectorAll('.faq-item'),
          { opacity: 0, y: 50, scale: 0.9 },
          { 
            opacity: 1, 
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: faqRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Add hover effect to FAQ items
        faqRef.current.querySelectorAll('.faq-item').forEach((item) => {
          item.addEventListener('mouseenter', () => {
            gsap.to(item, { 
              x: 10, 
              backgroundColor: 'rgba(14, 165, 233, 0.05)',
              borderLeftColor: '#0ea5e9',
              duration: 0.3 
            });
          });
          item.addEventListener('mouseleave', () => {
            gsap.to(item, { 
              x: 0, 
              backgroundColor: 'white',
              borderLeftColor: 'rgba(56, 189, 248, 0.3)',
              duration: 0.3 
            });
          });
        });
      }

      // Social links animation
      const socialBox = document.querySelector('.social-links-box');
      if (socialBox) {
        gsap.fromTo(socialBox.querySelectorAll('.social-link'),
          { opacity: 0, scale: 0, rotate: -180 },
          { 
            opacity: 1, 
            scale: 1,
            rotate: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: socialBox,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    };

    loadGSAP();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <EmailIcon sx={{ fontSize: 28 }} />,
      title: 'Email Us',
      content: 'support@uptrender.com',
      subtext: 'We reply within 24 hours'
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 28 }} />,
      title: 'Call Us',
      content: '+1 (800) 123-4567',
      subtext: '24/7 Support Line'
    },
    {
      icon: <LocationOnIcon sx={{ fontSize: 28 }} />,
      title: 'Visit Us',
      content: '123 Trading Street',
      subtext: 'New York, NY 10001'
    },
    {
      icon: <AccessTimeIcon sx={{ fontSize: 28 }} />,
      title: 'Working Hours',
      content: '24/7 Support',
      subtext: 'Trading never stops'
    }
  ];

  const faqs = [
    {
      question: 'How do I open a trading account?',
      answer: 'Simply click "Create Free Account" and follow the registration process. It takes less than 2 minutes!'
    },
    {
      question: 'What documents do I need for verification?',
      answer: 'You\'ll need a government-issued ID and proof of address (utility bill or bank statement).'
    },
    {
      question: 'How can I reset my password?',
      answer: 'Click "Forgot Password" on the login page and follow the instructions sent to your email.'
    },
    {
      question: 'How long do withdrawals take?',
      answer: 'Most withdrawals are processed within 1-3 business days depending on your payment method.'
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.93.07 4.28 4.28 0 004 2.98 8.521 8.521 0 01-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
      </svg>
    )},
    { name: 'Facebook', icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
      </svg>
    )},
    { name: 'LinkedIn', icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    )},
    { name: 'Instagram', icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 011.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772 4.915 4.915 0 01-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm6.5-.25a1.25 1.25 0 10-2.5 0 1.25 1.25 0 002.5 0zM12 9a3 3 0 110 6 3 3 0 010-6z"/>
      </svg>
    )},
    { name: 'Telegram', icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    )}
  ];

  return (
    <section className="contact-section">
      {/* Background */}
      <div className="contact-bg">
        <div className="contact-blob contact-blob-1"></div>
        <div className="contact-blob contact-blob-2"></div>
        <div className="contact-pattern"></div>
      </div>

      {/* Hero */}
      <div className="contact-hero" ref={heroRef}>
        <span className="contact-badge">Contact Us</span>
        <h1 className="contact-title">
          We'd Love to<br />
          <span className="highlight">Hear From You</span>
        </h1>
        <p className="contact-subtitle">
          Have questions? Our team is here to help. Reach out through any channel 
          and we'll get back to you as soon as possible.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="contact-info-grid" ref={infoGridRef}>
        {contactInfo.map((info, index) => (
          <div key={index} className="contact-info-card">
            <div className="info-icon">{info.icon}</div>
            <h4>{info.title}</h4>
            <p className="info-content">{info.content}</p>
            <span className="info-subtext">{info.subtext}</span>
          </div>
        ))}
      </div>

      {/* Main Contact Area */}
      <div className="contact-main">
        {/* Form */}
        <div className="contact-form-container" ref={formRef}>
          <div className="form-header">
            <h2>Send Us a Message</h2>
            <p>Fill out the form and we'll be in touch soon</p>
          </div>

          {submitted ? (
            <div className="form-success">
              <div className="success-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="btn-reset">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required 
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select 
                  id="subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a topic</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="account">Account Issues</option>
                  <option value="deposits">Deposits & Withdrawals</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows={5}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Map / Live Chat */}
        <div className="contact-sidebar" ref={sidebarRef}>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-pin">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <p>New York, NY</p>
              <span>123 Trading Street</span>
            </div>
          </div>

          <div className="live-chat-card">
            <div className="chat-header">
              <div className="chat-avatar">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                </svg>
              </div>
              <div>
                <h4>Live Chat</h4>
                <span className="status online">Available Now</span>
              </div>
            </div>
            <p>Get instant help from our support team</p>
            <button className="chat-btn">
              Start Chat
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>

          <div className="social-card">
            <h4>Follow Us</h4>
            <p>Stay connected on social media</p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a key={index} href="#" className="social-link" aria-label={social.name}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="contact-faq" ref={faqRef}>
        <h2>Quick <span className="highlight">Answers</span></h2>
        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <h4>{faq.question}</h4>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
