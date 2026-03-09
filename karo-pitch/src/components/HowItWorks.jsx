import React from 'react';
import { Send, CheckCircle, Mic, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: <Send size={32} className="step-icon-svg" />,
    title: 'Apply with Pitch Deck',
    description: 'Submit your startup details, traction, and an elevator pitch video.',
  },
  {
    icon: <CheckCircle size={32} className="step-icon-svg" />,
    title: 'Get Shortlisted',
    description: 'Our team at KaroStartup reviews your application based on market potential.',
  },
  {
    icon: <Mic size={32} className="step-icon-svg" />,
    title: 'Pitch Live to Investors',
    description: 'Present your business in a closed-room interactive session with active VCs.',
  },
  {
    icon: <TrendingUp size={32} className="step-icon-svg" />,
    title: 'Raise Funding & Scale',
    description: 'Secure capital, get mentorship, and grow your brand across Bharat.',
  },
];

const HowItWorks = () => {
  return (
    <section className="section how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">
            The Journey to <span className="text-gradient">Funding.</span>
          </h2>
          <p className="section-subtitle">A simple, transparent 4-step process designed for founders.</p>
        </div>
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className="step-card glass-panel" key={index}>
              <div className="step-number">0{index + 1}</div>
              <div className="step-icon">
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
