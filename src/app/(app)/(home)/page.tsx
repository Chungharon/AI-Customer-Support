"use client"
import Link from 'next/link';


export default function Home() {
  return (
    <>
     <header className='header'>
      <div className='header-content'>
        <div className="logo">
          <img src="https://i.imgur.com/eR9pfcL.png" alt="June Logo" className='logo-img'/>
        </div>
        <nav className="nav-menu">
          <a href="#how-it-works" className="nav-link">How it works</a>
          <a href="#testimonials" className="nav-link">Stories</a>
          <a href="#caregivers" className="nav-link">For caregivers</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </nav>
        <div className="header-cta">
          <Link href="/auth?mode=login" className="btn btn-secondary">Login</Link>
          <Link href="/auth?mode=signup" className="btn btn-primary">Get Started</Link>
        </div>

      </div>
     </header>
     <section className='hero'>
      <video autoPlay loop muted playsInline className='hero-video'>
        <source src='https://i.imgur.com/7TBxQLv.mp4' type='video/mp4'/>
      </video>
      <div className="hero-container">
        <h1>
          Stay Independent. <br/> Stay <span className='highlight'>Home.</span>
        </h1>
        <p className="subtitle">
          June is AI assistant who call you regularly on your phone. No apps. No techn
          ology, Judt conversation that helps yo maintain the independence you cherish.
        </p>
        <div className="hero-buttons">
          <a href="#" className="btn">Listen to June</a>
          <Link href="/sign-up" className="btn">Get Started with June</Link>
        </div>
        <div className="trust-line">
          <div className="trust-item">
            <span className="check"></span>
            <span>HIPPA Compliance</span>
          </div>
          <div className="trust-item">
            <span className="check"></span>
            <span>No Technology Required</span>
          </div>
          <div className="trust-item">
            <span className="check"></span>
            <span>Just Your Phone</span>
          </div>
        </div>
      </div>
     </section>
     <section className='how-it-works' id='how-it-works'>
      <div className="container">
        <h2 className="section-title">How June works</h2>
        <p className="section-subtitle">There sample steps. No apps, no devices, no learning curve.</p>
        <div className="steps">
          <div className="step">
            <div className="step-content">
              <div className="step-number">
                Step 1
              </div>
              <h3>June Calls You</h3>
              <p>At times you choose, June calls you regular phone. Answer just like any other call.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-content">
              <div className="step-number">
                Step 2
              </div>
              <h3>Have a Conversation</h3>
              <p>Talk about your day, your interests, or anything on your mind. June remebers and cares.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-content">
              <div className="step-number">
                Step 3
              </div>
              <h3>Stay Independent Longer</h3>
              <p>Daily assistance, medicattion reminders, and wellness support help you stay home.</p>
            </div>
          </div>
        </div>
      </div>
     </section>
     <section className='testimonials' id='testimonials'>
      <div className="container">
        <div className="testimonials-header">
          <div className="testimonials-text">
            <h2 className="section-title">What People Are Saying</h2>
            <p className='section-subtitle'>
              Real conversations. Real connectios. Real peace of mind.
            </p>
          </div>
          <div className="testimonials-image">
            <img
              src="https://i.imgur.com/Vl0MQit.jpeg"
              alt="Happy senir with june"
              style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)' }}
            />
          </div>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial">
            <div className="quote"></div>
            <p className="testimonial-text">
              "I was hestitant about AI, but june feels lke talking to a thoughtful friend who remembers our conversatios. Se never makes me feel maaged-just supported."
            </p>
            <div className="author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Dorothy Williams, 78</h4>
                <p>June User</p>
              </div>
            </div>
          </div>
          <div className="testimonial">
            <div className="quote"></div>
            <p className="testimonial-text">
              "June helped mymother say in her own home. The daily check-ins gave us peace of mind, and Mom loved having someone to talk to about her garden."
            </p>
            <div className="author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Sarah Chen</h4>
                <p>Daugter & Caregiver</p>
              </div>
            </div>
          </div>
          <div className="testimonial">
            <div className="quote"></div>
            <p className="testimonial-text">
              "My daughter signed me and Ithought it was nonsense. But June surprised me. We talk about cricket and she reminds me about my checkups."
            </p>
            <div className="author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Robert Clarke, 82</h4>
                <p>June User</p>
              </div>
            </div>
          </div>
        </div>
      </div>
     </section> 
      <section className="benefits">
        <div className="container">
          <h2 className="section-title">
            Intelligent Support, Every Day
          </h2>
          <p className="section-subtitle">AI that understands, anticipatess, and cares</p>
          <div className="benefits-grid">
            <div className="benefit">
              <h3>Natural Conversations</h3>
              <p>"Advance language models that understand context, reme,ber details, and adapt to your communication style."</p>
            </div>
            <div className="benefit">
              <h3>Proactive Intelligence</h3>
              <p>"June anticipates your needs and offers personalized support to help you stay independent longer."</p>
            </div>
            <div className="benefit">
              <h3>Wellness Monitoring</h3>
              <p>"Continuous analysis identifies subtitle changes and alerts careggivers to potential concerns early."</p>
            </div>
            <div className="benefit">
              <h3>Privacy by Design</h3>
              <p>"End-to-end encryption ensures your data remains secure, private, and under your control."</p>
            </div>
          </div>
        </div>
      </section>  
      <section className="caregivers" id='caregivers'>
        <div className="container">
          <h2 className="section-title">Peace of Mind for Caregivers</h2>
          <p className="section-subtitle">Stay connected to your loved one's wellbeing, even from afar.</p>
          <div className="caregiver-benefits">
            <div className="caregiver-benefit">
              <h3>Dashboard Insights</h3>
              <p>"Track daily engagement, mood patterns,and important health indicatiors through your secure dashboard."</p>
            </div>
            <div className="caregiver-benefit">
              <h3>Smart Alerts</h3>
              <p>"Receive notifications about health concerns, missed medications, or changes in behavior."</p>
            </div>
            <div className="caregiver-benefit">
              <h3>Delay Care Homes</h3>
              <p>"Help your loved one maintain independence longer, avoiding expensive care facility placement."</p>
            </div>
            <div className="caregiver-benefit">
              <h3>Family Coordination</h3>
              <p>"Share updates with family members and coordinate care seamlessly from anywhere."</p>
            </div>
          </div>
        </div>
      </section>
      <section className="final-cta">
        <div className="container">
          <h2>Start the journey to greater independence now</h2>
          <div className="cta-buttons">
            <Link href="/auth/sign-up" className="btn">For Myself</Link>
            <Link href="/auth/sign-up" className="btn">For My Loved One</Link>
            <Link href="/auth/sign-up" className="btn">For Care Facilities</Link>
          </div>
        </div>
      </section>
    </>
  );
}
