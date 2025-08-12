import { useState } from 'react';
import { CVTemplate } from '@/types';
import { Button } from '@components/UI/Button';
import * as clsx from 'clsx';
import './TemplateCard.scss';

interface TemplateCardProps {
  template: CVTemplate;
  onClick: () => void;
  className?: string;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  onClick,
  className
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className={clsx('template-card', className)}>
      <div className="template-card__image-container">
        {!imageError ? (
          <img
            src={template.thumbnail}
            alt={template.name}
            className={clsx('template-card__image', {
              'template-card__image--loaded': imageLoaded
            })}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          <div className="template-card__image-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21,15 16,10 5,21"/>
            </svg>
          </div>
        )}

        {!imageLoaded && !imageError && (
          <div className="template-card__loading">
            <div className="template-card__loading-spinner"></div>
          </div>
        )}

        <div className="template-card__overlay">
          <Button
            variant="primary"
            size="sm"
            onClick={onClick}
            className="template-card__use-button"
          >
            Use Template
          </Button>
        </div>
      </div>

      <div className="template-card__content">
        <h3 className="template-card__title">{template.name}</h3>
        <p className="template-card__description">{template.description}</p>
        
        <div className="template-card__meta">
          <span className="template-card__category">
            {template.category}
          </span>
          
          <div className="template-card__tags">
            {template.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="template-card__tag">
                {tag}
              </span>
            ))}
            {template.tags.length > 3 && (
              <span className="template-card__tag template-card__tag--more">
                +{template.tags.length - 3}
              </span>
            )}
          </div>
        </div>

        <div className="template-card__industries">
          <small className="template-card__industries-label">
            Best for: {template.industry.join(', ')}
          </small>
        </div>
      </div>
    </div>
  );
};