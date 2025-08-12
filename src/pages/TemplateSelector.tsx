import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@store/hooks';
import { loadTemplate } from '@store/slices/templatesSlice';
import { TemplateGallery } from '@components/Templates/TemplateGallery';
import { useTemplates } from '@hooks/useTemplates';
import { CVTemplate } from '@/types';
import { Loading } from '@components/UI/Loading';

const TemplateSelector: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useTemplates();

  const handleTemplateSelect = (template: CVTemplate) => {
    dispatch(loadTemplate(template));
    navigate(`/editor/${template.id}`);
  };

  if (loading) {
    return (
      <div className="template-selector template-selector--loading">
        <Loading size="lg" message="Loading templates..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="template-selector template-selector--error">
        <div className="template-selector__error">
          <h2>Failed to Load Templates</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="template-selector">
      <TemplateGallery />
    </div>
  );
};

export default TemplateSelector;