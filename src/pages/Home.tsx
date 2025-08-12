import { useNavigate } from 'react-router-dom';
import { Button } from '@components/UI/Button';
import './Home.scss';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/templates');
  };

  const features = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21,15 16,10 5,21"/>
        </svg>
      ),
      title: 'Professional Templates',
      description: 'Choose from dozens of professionally designed CV templates across various industries and styles.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ),
      title: 'Easy Drag & Drop',
      description: 'Customize your CV with intuitive drag-and-drop editing. No design experience required.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14,2 14,8 20,8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10,9 9,9 8,9"/>
        </svg>
      ),
      title: 'Multiple Export Formats',
      description: 'Export your CV as PDF, PNG, JPEG, or SVG. Perfect for both digital and print applications.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      title: 'ATS-Friendly',
      description: 'All templates are optimized for Applicant Tracking Systems to help you get past initial screenings.'
    }
  ];

  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__hero-content">
          <h1 className="home__hero-title">
            Create Your Perfect CV in Minutes
          </h1>
          <p className="home__hero-subtitle">
            Professional, ATS-friendly CV templates with drag-and-drop editing. 
            Stand out from the crowd with a beautifully designed resume.
          </p>
          <div className="home__hero-actions">
            <Button
              variant="primary"
              size="lg"
              onClick={handleGetStarted}
              className="home__hero-cta"
            >
              Get Started Free
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => navigate('/templates')}
              className="home__hero-browse"
            >
              Browse Templates
            </Button>
          </div>
        </div>
        
        <div className="home__hero-visual">
          <div className="home__hero-preview">
            <img
              src="/images/cv-preview.png"
              alt="CV Builder Preview"
              className="home__hero-image"
            />
          </div>
        </div>
      </section>

      <section className="home__features">
        <div className="home__features-content">
          <h2 className="home__features-title">
            Everything You Need to Create a Standout CV
          </h2>
          
          <div className="home__features-grid">
            {features.map((feature, index) => (
              <div key={index} className="home__feature-card">
                <div className="home__feature-icon">
                  {feature.icon}
                </div>
                <h3 className="home__feature-title">
                  {feature.title}
                </h3>
                <p className="home__feature-description">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home__cta">
        <div className="home__cta-content">
          <h2 className="home__cta-title">
            Ready to Create Your Professional CV?
          </h2>
          <p className="home__cta-subtitle">
            Join thousands of job seekers who have successfully landed their dream jobs with our CV builder.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={handleGetStarted}
          >
            Start Building Now
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;