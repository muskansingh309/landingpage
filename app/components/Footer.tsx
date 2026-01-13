'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './Footer.css';

const Footer: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const tradingLinks = [
    'Home', 'Services', 'Pricing', 'Contact'
  ];

  const aboutLinks = [
    'Terms & Conditions', 'Privacy Policy', 'Refund Policy', 
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* First Row - Logo and Descriptions */}
        <div className="footer-top">
          
          {/* Logo */}
          <div className="footer-logo">
            <a href="#" className="footer-logo-link">
              <span className="footer-logo-text">Uptrender</span>
              <div className="footer-logo-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
            </a>
          </div>

          {/* Column 1 */}
          <div className="footer-description">
            <h3 className="footer-description-title">
              Become a pro trader<br />
              <span>with Uptrender</span>
            </h3>
            <p className="footer-description-text">
              Join Uptrender, the premier online trading platform, and unlock your potential as a pro trader. With access to Forex, stocks, multipliers, indices, and more, you can easily diversify your trading portfolio.
            </p>
            {isExpanded && (
              <p className="footer-description-text footer-description-expanded">
                Our user-friendly interface, advanced tools, and comprehensive educational resources provide everything you need to succeed. Enjoy a secure and reliable trading experience with dedicated support every step of the way.
              </p>
            )}
          </div>

          {/* Column 2 */}
          <div className="footer-description">
            <h3 className="footer-description-title">
              A reliable trading<br />
              platform is essential<br />
              <span>for success</span>
            </h3>
            <p className="footer-description-text">
              Investing can be risky, so choosing the right broker is essential. You need a reliable online trading platform that provides a safe and comfortable experience.
            </p>
            {isExpanded && (
              <div className="footer-description-expanded">
                <p className="footer-advantages-title">Advantages of Uptrender:</p>
                <ul className="footer-advantages-list">
                  <li>$10 minimum deposit</li>
                  <li>Open trades from $1</li>
                  <li>Free refillable demo account</li>
                  <li>Over 100 trading instruments</li>
                  <li>24/7 customer support</li>
                </ul>
              </div>
            )}
          </div>

          {/* Column 3 */}
          <div className="footer-description">
            <h3 className="footer-description-title">
              Learn trading with an<br />
              <span>easy-to-use platform</span>
            </h3>
            <p className="footer-description-text">
              Technical tools and trading instruments are key features of our platform. Additionally, a user-friendly interface and supportive educational setting provide beginners with the best learning and trading experience.
            </p>
            {isExpanded && (
              <p className="footer-description-text footer-description-expanded">
                Uptrender&apos;s Help Center is an extensive yet concise knowledge base, designed to help you start your learning journey without being overwhelmed.
              </p>
            )}
          </div>
        </div>

        {/* Read All Button */}
        <div className="footer-read-all-wrapper">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`footer-read-all-btn ${isExpanded ? 'expanded' : ''}`}
          >
            {isExpanded ? 'Show less' : 'Read all'}
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Second Row - Links Section */}
        <div className="footer-links-section">
          
          {/* Social Media */}
          <div className="footer-social">
            <h4 className="footer-social-title">
              Follow us on<br />
              <span>social media</span>
            </h4>
            <div className="footer-social-icons">
              <a href="#" className="footer-social-icon">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-icon">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-icon">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-icon">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Trading Links */}
          <div className="footer-links-column">
            <h4>Useful Links</h4>
            <ul className="footer-links-list">
              {tradingLinks.map((link, index) => (
                <li key={index}>
                  <Link href="#">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div className="footer-links-column">
            <h4>More Links</h4>
            <ul className="footer-links-list">
              {aboutLinks.map((link, index) => (
                <li key={index}>
                  <Link href="#">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* QR Code Section */}
          <div className="footer-qr-section">
            <div className="footer-qr-wrapper">
              <div className="footer-qr-code">
                <svg viewBox="0 0 100 100">
                  {/* Top-left corner */}
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="#0284c7"/>
                  <rect x="9" y="9" width="17" height="17" rx="2" fill="#fff"/>
                  <rect x="13" y="13" width="9" height="9" rx="1" fill="#0284c7"/>
                  
                  {/* Top-right corner */}
                  <rect x="70" y="5" width="25" height="25" rx="3" fill="#0284c7"/>
                  <rect x="74" y="9" width="17" height="17" rx="2" fill="#fff"/>
                  <rect x="78" y="13" width="9" height="9" rx="1" fill="#0284c7"/>
                  
                  {/* Bottom-left corner */}
                  <rect x="5" y="70" width="25" height="25" rx="3" fill="#0284c7"/>
                  <rect x="9" y="74" width="17" height="17" rx="2" fill="#fff"/>
                  <rect x="13" y="78" width="9" height="9" rx="1" fill="#0284c7"/>
                  
                  {/* Data patterns */}
                  <rect x="38" y="8" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="50" y="8" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="44" y="18" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="56" y="18" width="6" height="6" rx="1" fill="#0284c7"/>
                  
                  <rect x="8" y="38" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="18" y="44" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="8" y="50" width="6" height="6" rx="1" fill="#0284c7"/>
                  
                  <rect x="38" y="38" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="50" y="38" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="44" y="48" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="56" y="44" width="6" height="6" rx="1" fill="#0284c7"/>
                  
                  <rect x="76" y="38" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="86" y="44" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="76" y="50" width="6" height="6" rx="1" fill="#0284c7"/>
                  
                  <rect x="38" y="76" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="50" y="76" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="44" y="86" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="56" y="86" width="6" height="6" rx="1" fill="#0284c7"/>
                  
                  <rect x="76" y="76" width="6" height="6" rx="1" fill="#0284c7"/>
                  <rect x="86" y="86" width="6" height="6" rx="1" fill="#0284c7"/>
                </svg>
              </div>
              <div className="footer-qr-content">
                <h4>
                  Financial future<br />
                  <span>in your hands</span>
                </h4>
                <a href="#" className="footer-download-btn">
                  Download app
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="footer-copyright">© 2014-2026 Uptrender</p>
          <p className="footer-disclaimer">
            The Transactions offered by this Website can be executed only by fully competent adults. Transactions with financial instruments offered on the Website involve substantial risk and trading may be very risky. If you make Transactions with the financial instruments offered on this Website, you might incur substantial losses or even lose everything in your Account. Before you decide to start Transactions with the financial instruments offered on the Website, you must review the Service Agreement and Risk Disclosure Information.
          </p>
          <div className="footer-legal-links">
            <Link href="#">Legal information</Link>
            <Link href="#">Regulation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
