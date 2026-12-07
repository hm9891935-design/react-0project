import './LiveStreamSteps.css';
import { SectionHeader, Sectionwrapper } from '../../Components/index';

const LiveStreamSteps = () => {
  const steps = [
    {
      id: 1,
      icon: '👤',
      title: 'Go To Your Profile',
      description: 'Cyborg Gaming is free HTML CSS website template provided by TemplateMo.',
    },
    {
      id: 2,
      icon: '🎥',
      title: 'Live Stream Button',
      description: 'If you wish to support us, you can make a small contribution via PayPal.',
    },
    {
      id: 3,
      icon: '📡',
      title: 'You Are Live',
      description: 'You are not allowed to redistribute this template downloadable ZIP file.',
    },
  ];

  return (
    <section className="live-stream-steps">
      <Sectionwrapper>
        <SectionHeader>
          <h4><em>How To Start</em> Your Live Stream</h4>
        </SectionHeader>
        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.id}>
              <div className="step-icon">{step.icon}</div>
              <h5>{step.title}</h5>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        <div className="steps-action">
          <a href="/Profile" className="pink-btn">Go To Profile</a>
        </div>
      </Sectionwrapper>
    </section>
  );
};

export default LiveStreamSteps;