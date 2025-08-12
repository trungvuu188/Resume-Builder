import { useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { toggleSidebar, openModal, closeModal } from '@store/slices/uiSlice';
import { Button } from '@components/UI/Button';
import { ExportModal } from '@components/Modals/ExportModal';
import * as clsx from 'clsx';
import './Header.scss';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { sidebarCollapsed, modals } = useAppSelector(state => state.ui);
  const selectedTemplate = useAppSelector(state => state.templates.selectedTemplate);

  const isEditorPage = location.pathname.includes('/editor');

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleNewCV = () => {
    navigate('/templates');
  };

  const handleExport = () => {
    dispatch(openModal('export'));
  };

  const handleSave = () => {
    // Implement save functionality
    console.log('Save CV');
  };

  return (
    <>
      <header className="header">
        <div className="header__left">
          {isEditorPage && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dispatch(toggleSidebar())}
              className="header__sidebar-toggle"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </Button>
          )}

          <button
            className="header__logo"
            onClick={handleLogoClick}
            aria-label="Go to homepage"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21,15 16,10 5,21"/>
            </svg>
            <span className="header__logo-text">CV Builder</span>
          </button>
        </div>

        <div className="header__center">
          {isEditorPage && selectedTemplate && (
            <div className="header__template-info">
              <h1 className="header__template-name">{selectedTemplate.name}</h1>
              <span className="header__template-category">{selectedTemplate.category}</span>
            </div>
          )}
        </div>

        <div className="header__right">
          {!isEditorPage ? (
            <Button variant="primary" onClick={handleNewCV}>
              Create CV
            </Button>
          ) : (
            <div className="header__editor-actions">
              <Button variant="ghost" onClick={handleSave}>
                Save
              </Button>
              <Button variant="primary" onClick={handleExport}>
                Export
              </Button>
            </div>
          )}
        </div>
      </header>

      <ExportModal
        isOpen={modals.export}
        onClose={() => dispatch(closeModal('export'))}
      />
    </>
  );
};