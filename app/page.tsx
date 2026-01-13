import TradingViewWidget from './components/TradingViewWidget';
import Footer from './components/Footer';
import AnimationProvider from './components/AnimationProvider';

export default function Home() {
  return (
    <AnimationProvider>
    <div className="site">
      {/* Header */}
      <header className="site-header">
        <nav className="site-nav">
          <div className="brand">
            <span>Uptrender</span>
            <svg className="icon-brand" viewBox="0 0 24 24" fill="none" width="24" height="24" aria-hidden>
              <path d="M2 12L8 6L14 12L20 6L22 8L14 16L8 10L4 14L2 12Z" fill="var(--emerald-500)" />
            </svg>
          </div>

          <div className="nav-center">
            <div className="nav-links">
              <a href="/" className="nav-link">Home</a>
              <a href="/about" className="nav-link">About</a>
              <a href="/services" className="nav-link">Services</a>
              <a href="/pricing" className="nav-link">Pricing</a>
              <a href="/contact" className="nav-link">Contact Us</a>
            </div>
          </div>

          <div className="nav-actions">
            <button className="btn btn-ghost" aria-label="language"><span>🇬🇧</span></button>
            <button className="btn btn-ghost">Sign in</button>
            <button className="btn btn-primary">Try for free</button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
           <div className="shape shape-5"></div>
          <div className="shape shape-6"></div>
          <div className="shape shape-7"></div>
          <div className="shape shape-8"></div>
          <div className="shape shape-9"></div>
          <div className="shape shape-10"></div>
           <div className="shape shape-11"></div>
          <div className="circle-lg"></div>
        </div>

        <div className="hero-content">
          <div className="hero-text">
          <h1 className="hero-title">Build confidence<br/>with every single trade</h1>
            <div className="hero-cta">
            <button className="cta-primary">Start now for $0</button>
            <a href="#" className="hero-link">Learn more
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          </div>
        </div>

        {/* Dashboard Video (moved outside hero-content so width isn't constrained) */}
        <div className="dashboard-video-container">
          <video className="dashboard-video" autoPlay loop muted playsInline>
            <source src="/dashboardvideo.mov" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <button className="chat-button" aria-label="chat">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </section>

<br/>
      {/* Modern Trading Platform Section */}
      <section className="platform-section">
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

      {/* Discover Section */}
      <section className="discover-section">
        <h1 className="discover-title">
          Discover the perfect<br/>
          blend of <span className="highlight">care, reliability</span><br/>
          and <span className="highlight">usability</span>
        </h1>
      </section>

      {/* Risk Free Instruments Section */}
      <section className="risk-free-section">
        <h2 className="risk-free-title">Explore trading<br/>with risk-free instruments</h2>
        
        {/* Demo Account Card - Large */}
        <div className="demo-card">
          <div className="demo-card-inner">
            <div className="demo-content">
              <h3>Demo account</h3>
              <p>designed for practice</p>
              <button className="try-btn">Try now</button>
              <a href="#" className="learn-link">Learn more <span>›</span></a>
            </div>
          </div>
          <div className="demo-image">
            <img src="/girl.png" alt="Girl with phone" />
          </div>
        </div>

        {/* Grid of cards */}
        <div className="risk-grid">
          {/* Risk-free trades */}
            <div className="risk-card card-a">
            <div className="risk-card-header">
              <h3>Risk-free trades</h3>
              <p>allow you to trade confidently</p>
              <a href="#" className="learn-link">Learn more <span>›</span></a>
            </div>
            <div className="risk-card-image">
              <img src="/riskfree.webp" alt="Trading screen" />
            </div>
          </div>

          {/* Insured deposits */}
            <div className="risk-card card-b">
            <div className="risk-card-header">
              <h3>Insured deposits</h3>
              <a href="#" className="learn-link">Learn more <span>›</span></a>
            </div>
            <div className="risk-card-image">
              <img src="/insured.webp" alt="Insured deposits" />
            </div>
          </div>

          {/* Stop loss/Take profit */}
            <div className="risk-card card-d">
            <div className="risk-card-header">
              <h3>Stop loss/Take profit</h3>
              <p>close the trade on your terms</p>
            </div>
            <div className="risk-card-image">
              <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/instruments_sltp_bg-12.png" alt="Stop loss" />
            </div>
          </div>

          {/* Negative balance */}
            <div className="risk-card card-c">
            <div className="risk-card-header">
              <h3>Negative balance<br/>protection <span className="toggle-icon">●</span></h3>
              <p>so you only risk your trade amount</p>
            </div>
            <div className="risk-card-image">
              <img src="/negativebalance.webp" alt="Negative balance protection" />
            </div>
          </div>
        </div>
      </section>

      {/* Amount Duration Section */}
      <section className="amount-section">
        <div className="amount-card">
          <div className="chart-visual">
            <div className="chart-line"></div>
            <div className="price-tag">$10.00 <span>↗</span></div>
            <div className="price-indicator">1917.45</div>
            <div className="amount-controls">
              <div className="control-box">
                <span className="label">Amount</span>
                <span className="value">$10</span>
              </div>
              <div className="control-box">
                <span className="label">Duration</span>
                <span className="value">1 min</span>
              </div>
            </div>
          </div>
          <div className="amount-content">
            <h3>You choose<br/>the <span className="highlight">amount and duration</span><br/>of your trade</h3>
            <p>Open trades starting with as little as $1<br/>with durations as low as 5 seconds</p>
          </div>
        </div>
      </section>

      {/* Regulation Section */}
      <section className="regulation-section">
        <h2>Uptrender is a licensed and<br/>regulated online broker</h2>
        <div className="regulation-badges">
          <div className="badge-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3L2 9v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9l-10-6zm0 2.18l8 4.8V20H4V9.98l8-4.8zM8 16h8v2H8v-2zm0-4h8v2H8v-2z"/>
            </svg>
          </div>
          <div className="badge-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
            </svg>
          </div>
          <div className="badge-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
            </svg>
          </div>
          <div className="badge-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
            </svg>
          </div>
          <div className="badge-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 10h3v7H4v-7zm6.5 0h3v7h-3v-7zM2 19h20v3H2v-3zm15-9h3v7h-3v-7zm-2.5-9L12 5l-2.5-4h5z"/>
            </svg>
          </div>
        </div>
        <a href="#" className="learn-link">Learn more <span>›</span></a>
        <div className="regulation-logo">
          <img src="/circle.png" alt="Olymptrade Logo 3D" />
        </div>
      </section>

      {/* Confident Trading Section */}
      <section className="confident-section">
        <h2>On your way<br/>to confident trading</h2>
        <div className="confident-grid">
          {/* 24/7 Support */}
          <div className="confident-card">
            <h3>24/7 support</h3>
            <p>in your language</p>
            <div className="support-visual">
              <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/help_support_bg-17.png" alt="Support agent" />
              <div className="greetings">
                <span>Hello!</span>
                <span className="highlight">Aloha!</span>
                <span>Salut!</span>
              </div>
            </div>
          </div>

          {/* Trading Signals */}
          <div className="confident-card">
            <h3>Trading signals</h3>
            <p><span className="highlight">help you</span> notice profitable trends</p>
            <div className="signal-visual">
              <div className="signal-chart"></div>
              <div className="signal-tag">$10.00 <span className="down">↘</span></div>
            </div>
          </div>

          {/* Strategies */}
          <div className="confident-card">
            <h3>Strategies</h3>
            <p><span className="highlight">help you make</span> the right decision</p>
            <div className="strategy-visual">
              <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/help_strategies_bg-19.png" alt="Strategy icons" />
            </div>
          </div>

          {/* Learning */}
          <div className="confident-card">
            <h3>Learning</h3>
            <p>helps you to <span className="highlight">get results</span></p>
            <div className="learning-visual">
              <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/help_learning_bg-18.png" alt="Learning modules" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Withdrawal Section */}
      <section className="withdrawal-section">
        <h1><span className="highlight-blue">Quick withdrawal</span><br/>with local payment options</h1>
        <a href="#" className="show-all-link">Show all 24 <span>›</span></a>
        <div className="payment-cards-carousel">
          <div className="payment-card">
            <svg width="60" height="40" viewBox="0 0 60 40" fill="none">
              <rect width="60" height="40" rx="8" fill="#1e3a8a"/>
              <text x="30" y="24" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">UPI</text>
            </svg>
            <span>UPI</span>
          </div>
          <div className="payment-card">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#1e3a8a">
              <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
            </svg>
            <span>Bank Cards</span>
          </div>
          <div className="payment-card">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#1e3a8a">
              <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
            </svg>
            <span>Net Banking</span>
          </div>
          <div className="payment-card">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#1e3a8a">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>Binance Pay</span>
          </div>
          <div className="payment-card">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#1e3a8a">
              <circle cx="12" cy="12" r="10" stroke="#1e3a8a" strokeWidth="2" fill="none"/>
              <text x="12" y="16" textAnchor="middle" fill="#1e3a8a" fontSize="10" fontWeight="bold">₮</text>
            </svg>
            <span>Tether USDT</span>
          </div>
          <div className="payment-card">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#1e3a8a">
              <circle cx="12" cy="12" r="10" stroke="#1e3a8a" strokeWidth="2" fill="none"/>
              <text x="12" y="16" textAnchor="middle" fill="#1e3a8a" fontSize="10" fontWeight="bold">₮</text>
            </svg>
            <span>USDT TRC20</span>
          </div>
        </div>
      </section>

      {/* Smooth Trading Experience Section */}
      <section className="smooth-trading-section">
        <h2>Smooth trading experience</h2>
        <div className="smooth-grid">
          <div className="smooth-card">
            <h3>Deposit just <span className="highlight-blue">$10</span></h3>
            <p>to start trading</p>
            <div className="smooth-visual">
              <img src="/coin.webp" alt="$10 coin stack" />
            </div>
          </div>
          <div className="smooth-card">
            <h3>24/7 local assets</h3>
            <div className="clock-visual">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="55" stroke="#e2e8f0" strokeWidth="2" fill="none" strokeDasharray="4 4"/>
                <line x1="60" y1="60" x2="60" y2="30" stroke="#64748b" strokeWidth="3" strokeLinecap="round"/>
                <line x1="60" y1="60" x2="85" y2="60" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="60" cy="60" r="4" fill="#1e3a8a"/>
              </svg>
            </div>
          </div>
          <div className="smooth-card">
            <h3>Increased profitability</h3>
            <p>of up to <span className="highlight-blue">93%</span></p>
            <div className="smooth-visual">
              <img src="/profit.webp" alt="93% profitability" />
            </div>
          </div>
          <div className="smooth-card">
            <h3>Personal trading advice</h3>
            <p>from experts</p>
            <div className="smooth-visual expert-visual">
              <video autoPlay loop muted playsInline>
                <source src="/mengif.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Global Community Section */}
      <section className="global-section">
        <div className="globe-background">
          <img src="earth.png" alt="Earth" />
        </div>
        <h2>Uptrender operates<br/>in <span className="highlight-blue">130+ countries</span></h2>
        <div className="avatar-row">
          <div className="avatar"><img src="https://i.pravatar.cc/80?img=1" alt="User 1" /></div>
          <div className="avatar"><img src="https://i.pravatar.cc/80?img=2" alt="User 2" /></div>
          <div className="avatar"><img src="https://i.pravatar.cc/80?img=3" alt="User 3" /></div>
          <div className="avatar"><img src="https://i.pravatar.cc/80?img=4" alt="User 4" /></div>
          <div className="avatar"><img src="https://i.pravatar.cc/80?img=5" alt="User 5" /></div>
          <div className="avatar"><img src="https://i.pravatar.cc/80?img=6" alt="User 6" /></div>
          <div className="avatar plus-avatar">
            <span>+</span>
          </div>
        </div>
        <a href="#" className="community-link">Join our communities <span>›</span></a>
      </section>

      {/* Testimonials & Awards Section */}
      <section className="testimonials-section">
        <div className="testimonials-grid">
          {/* Testimonial Card with Carousel */}
          <div className="testimonial-card">
            <div className="testimonial-carousel-wrapper">
              <div className="testimonial-carousel">
                {/* Review 1 */}
                <div className="testimonial-slide">
                  <div className="user-badge"><span>A</span></div>
                  <p className="user-name">Anuchit Phrombut</p>
                  <h3 className="review-title">very smooth</h3>
                  <p className="review-text">The platform is smooth to use. I like that there are many trading modes. And you don&apos;t have to change accounts or platforms. Everything is gathered in one place, which is very convenient 👍</p>
                  <div className="stars">★★★★★</div>
                </div>
                {/* Review 2 */}
                <div className="testimonial-slide">
                  <div className="user-badge"><span>M</span></div>
                  <p className="user-name">Maria Santos</p>
                  <h3 className="review-title">excellent service</h3>
                  <p className="review-text">Fast withdrawals and great customer support. The trading interface is intuitive and perfect for beginners. Highly recommend this platform! 🚀</p>
                  <div className="stars">★★★★★</div>
                </div>
                {/* Review 3 */}
                <div className="testimonial-slide">
                  <div className="user-badge"><span>R</span></div>
                  <p className="user-name">Rajesh Kumar</p>
                  <h3 className="review-title">best trading app</h3>
                  <p className="review-text">I&apos;ve tried many platforms but this one stands out. The signals are accurate and the learning resources helped me improve my trading skills significantly.</p>
                  <div className="stars">★★★★★</div>
                </div>
                {/* Review 4 */}
                <div className="testimonial-slide">
                  <div className="user-badge"><span>L</span></div>
                  <p className="user-name">Lisa Chen</p>
                  <h3 className="review-title">reliable platform</h3>
                  <p className="review-text">Been using for over a year now. Never had issues with deposits or withdrawals. The mobile app works flawlessly. Great experience overall! ✨</p>
                  <div className="stars">★★★★★</div>
                </div>
                {/* Review 5 */}
                <div className="testimonial-slide">
                  <div className="user-badge"><span>J</span></div>
                  <p className="user-name">John Smith</p>
                  <h3 className="review-title">highly recommended</h3>
                  <p className="review-text">Professional platform with excellent tools. The strategy builder helped me increase my profitability. Customer service is always responsive and helpful.</p>
                  <div className="stars">★★★★★</div>
                </div>
              </div>
            </div>
            <a href="#" className="trustpilot-link">More reviews on Trustpilot <span>›</span></a>
            <div className="carousel-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>

          {/* 11 Years Card with Awards Carousel */}
          <div className="years-card">
            <h3>11 years of excellence</h3>
            <div className="years-visual">
              <img src="/boxes.webp" alt="11 Years" />
            </div>
            <div className="awards-carousel-wrapper">
              <div className="awards-carousel">
                <div className="award">
                  <span className="year">2019</span>
                  <p>Best Mobile Trading Platform</p>
                </div>
                <div className="award featured">
                  <span className="year">2019</span>
                  <p>Best Customer Service Broker</p>
                </div>
                <div className="award">
                  <span className="year">2019</span>
                  <p>Best Broker in Philippines</p>
                </div>
                <div className="award">
                  <span className="year">2018</span>
                  <p>Most Innovative Platform</p>
                </div>
                <div className="award featured">
                  <span className="year">2020</span>
                  <p>Best Trading Experience</p>
                </div>
                <div className="award">
                  <span className="year">2021</span>
                  <p>Top Broker Asia</p>
                </div>
                <div className="award">
                  <span className="year">2020</span>
                  <p>Excellence in Service</p>
                </div>
                <div className="award featured">
                  <span className="year">2021</span>
                  <p>Best Mobile App</p>
                </div>
                 <div className="award">
                  <span className="year">2018</span>
                  <p>Most Innovative Platform</p>
                </div>
                <div className="award featured">
                  <span className="year">2020</span>
                  <p>Best Trading Experience</p>
                </div>
                <div className="award">
                  <span className="year">2021</span>
                  <p>Top Broker Asia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
    </AnimationProvider>
  );
}
