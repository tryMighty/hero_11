import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './index.css';

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(".navbar", { y: -50, opacity: 0 });
      gsap.set(".line-inner", { y: "100%" });
      gsap.set(".description", { opacity: 0, x: -20 });
      gsap.set(".cta-buttons a", { opacity: 0, y: 20 });
      gsap.set(".card-back", { x: 50, opacity: 0 });
      gsap.set(".card-front", { x: 50, opacity: 0 });
      gsap.set(".connector-line", { scaleY: 0, transformOrigin: "bottom" });

      // Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".navbar", { y: 0, opacity: 1, duration: 1 })
        .to(".line-inner", { y: "0%", duration: 1, stagger: 0.15 }, "-=0.5")
        .to(".description", { opacity: 1, x: 0, duration: 0.8 }, "-=0.4")
        .to(".cta-buttons a", { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, "-=0.6")
        .to(".card-back", { x: 0, opacity: 0.95, duration: 1 }, "-=0.4")
        .to(".card-front", { x: 0, opacity: 1, duration: 1 }, "-=0.8")
        .to(".connector-line", { scaleY: 1, duration: 1, ease: "power2.inOut" }, "-=0.5");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="hero-section" ref={containerRef}>
      <div className="grid-overlay"></div>
      <div className="fog-overlay"></div>
      
      <nav className="navbar">
        <div className="nav-links">
          <a href="#" className="active">Projects</a>
          <a href="#">Apartments</a>
          <a href="#">Hotels</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
        <a href="#" className="btn-outline nav-btn">Book a consultation</a>
      </nav>

      <main className="content-wrapper">
        <div className="text-content">
          <h1 className="main-title">
            <div className="line"><span className="line-inner">Architecture</span></div>
            <div className="line"><span className="line-inner">for Visionary</span></div>
          </h1>
          <div className="title-row">
            <h1 className="main-title">
              <div className="line"><span className="line-inner">Developments</span></div>
            </h1>
            <p className="description">
              We transform ambitious ideas into<br />
              remarkable apartments, hotels, and<br />
              destinations that stand the test of time.
            </p>
          </div>
          
          <div className="cta-buttons">
            <a href="#" className="btn-solid">View Projects</a>
            <a href="#" className="btn-outline">Start your Project</a>
          </div>
        </div>
      </main>

      <div className="cards-wrapper">
        <div className="connector-line">
          <div className="dot"></div>
        </div>
        <div className="cards-container">
          <div className="card card-front">
            <img src="/assets/card-1.jpg" alt="Living Room" />
            <div className="card-text">
              <p>Every element of the design was selected to prioritize warmth, serenity, and functionality, resulting in a home that feels intimate despite its impressive scale. The project reflects...</p>
              <button className="arrow-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="19" x2="19" y2="5"></line>
                  <polyline points="9 5 19 5 19 15"></polyline>
                </svg>
              </button>
            </div>
          </div>
          <div className="card card-back">
            <img src="/assets/card-2.jpg" alt="Bathroom" />
            <div className="card-text">
              <p>A carefully curated premium wood veneer ambient architecture and sophisticated aesthetic.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
