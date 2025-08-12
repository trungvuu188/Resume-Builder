import { useNavigate } from 'react-router-dom';
import { Button } from '@components/UI/Button';
import './NotFound.scss';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found__content">
        <div className="not-found__illustration">
          <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="12" cy="12" r="10"/>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
          </svg>
        </div>
        
        <h1 className="not-found__title">404</h1>
        <h2 className="not-found__subtitle">Page Not Found</h2>
        <p className="not-found__description">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="not-found__actions">
          <Button variant="primary" onClick={() => navigate('/')}>
            Go Home
          </Button>
          <Button variant="ghost" onClick={() => navigate('/templates')}>
            Browse Templates
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;