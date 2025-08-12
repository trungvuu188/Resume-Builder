import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { loadTemplate } from '@store/slices/templatesSlice';
import { getTemplateById } from '@data/templates';
import { CanvasEditor } from '@components/Canvas/CanvasEditor';
import { ElementPalette } from '@components/Canvas/ElementPalette';
import { PersonalInfoForm } from '@components/Forms/PersonalInfoForm';
import { ExperienceForm } from '@components/Forms/ExperienceForm';
import { Loading } from '@components/UI/Loading';
import { Button } from '@components/UI/Button';
import * as clsx from 'clsx';
import './CVEditor.scss';
import * as React from 'react';

const CVEditor: React.FC = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const { selectedTemplate, loading } = useAppSelector(state => state.templates);
  const { sidebarCollapsed } = useAppSelector(state => state.ui);
  
  const [activeTab, setActiveTab] = React.useState<'design' | 'personal' | 'experience'>('design');

  useEffect(() => {
    const loadTemplateData = async () => {
      if (templateId && !selectedTemplate) {
        const template = getTemplateById(templateId);
        if (template) {
          dispatch(loadTemplate(template));
        } else {
          navigate('/templates');
        }
      }
    };

    loadTemplateData();
  }, [templateId, selectedTemplate, dispatch, navigate]);

  if (loading) {
    return (
      <div className="cv-editor cv-editor--loading">
        <Loading size="lg" message="Loading editor..." />
      </div>
    );
  }

  if (!selectedTemplate) {
    return (
      <div className="cv-editor cv-editor--no-template">
        <div className="cv-editor__no-template">
          <h2>No Template Selected</h2>
          <p>Please select a template to start editing your CV.</p>
          <Button variant="primary" onClick={() => navigate('/templates')}>
            Browse Templates
          </Button>
        </div>
      </div>
    );
  }

  const sidebarTabs = [
    {
      id: 'design' as const,
      name: 'Design',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21,15 16,10 5,21"/>
        </svg>
      )
    },
    {
      id: 'personal' as const,
      name: 'Personal',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      )
    },
    {
      id: 'experience' as const,
      name: 'Experience',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      )
    }
  ];

  return (
    <div className={clsx('cv-editor', {
      'cv-editor--sidebar-collapsed': sidebarCollapsed
    })}>
      <div className="cv-editor__sidebar">
        <div className="cv-editor__sidebar-tabs">
          {sidebarTabs.map((tab) => (
            <button
              key={tab.id}
              className={clsx('cv-editor__sidebar-tab', {
                'cv-editor__sidebar-tab--active': activeTab === tab.id
              })}
              onClick={() => setActiveTab(tab.id)}
              title={tab.name}
            >
              <span className="cv-editor__sidebar-tab-icon">
                {tab.icon}
              </span>
              {!sidebarCollapsed && (
                <span className="cv-editor__sidebar-tab-text">
                  {tab.name}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="cv-editor__sidebar-content">
          {activeTab === 'design' && <ElementPalette />}
          {activeTab === 'personal' && <PersonalInfoForm />}
          {activeTab === 'experience' && <ExperienceForm />}
        </div>
      </div>

      <div className="cv-editor__main">
        <CanvasEditor />
      </div>
    </div>
  );
};

export default CVEditor;