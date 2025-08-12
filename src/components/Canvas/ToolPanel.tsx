import { useAppSelector, useAppDispatch } from '@store/hooks';
import { setActiveTool } from '@store/slices/uiSlice';
import { Button } from '@components/UI/Button';
import { Tool } from '@/types';
import * as clsx from 'clsx';
import './ToolPanel.scss';

// Icons (you can replace with your preferred icon library)
const ToolIcons = {
  select: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
    </svg>
  ),
  text: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4,7 4,4 20,4 20,7"/>
      <line x1="9" y1="20" x2="15" y2="20"/>
      <line x1="12" y1="4" x2="12" y2="20"/>
    </svg>
  ),
  rectangle: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    </svg>
  ),
  circle: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
    </svg>
  ),
  image: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <polyline points="21,15 16,10 5,21"/>
    </svg>
  ),
  line: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  )
};

const ToolLabels = {
  select: 'Select',
  text: 'Text',
  rectangle: 'Rectangle',
  circle: 'Circle',
  image: 'Image',
  line: 'Line'
};

export const ToolPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const { activeTool, sidebarCollapsed } = useAppSelector(state => state.ui);

  const tools: Tool[] = ['select', 'text', 'rectangle', 'circle', 'image', 'line'];

  const handleToolSelect = (tool: Tool) => {
    dispatch(setActiveTool(tool));
  };

  return (
    <div className={clsx('tool-panel', {
      'tool-panel--collapsed': sidebarCollapsed
    })}>
      <div className="tool-panel__header">
        <h3 className="tool-panel__title">Tools</h3>
      </div>
      
      <div className="tool-panel__content">
        <div className="tool-panel__tools">
          {tools.map(tool => (
            <button
              key={tool}
              className={clsx('tool-panel__tool', {
                'tool-panel__tool--active': activeTool === tool
              })}
              onClick={() => handleToolSelect(tool)}
              title={ToolLabels[tool]}
              aria-label={ToolLabels[tool]}
            >
              <span className="tool-panel__tool-icon">
                {ToolIcons[tool]}
              </span>
              {!sidebarCollapsed && (
                <span className="tool-panel__tool-label">
                  {ToolLabels[tool]}
                </span>
              )}
            </button>
          ))}
        </div>
        
        {!sidebarCollapsed && (
          <div className="tool-panel__section">
            <h4 className="tool-panel__section-title">Elements</h4>
            <div className="tool-panel__elements">
              {/* Element palette will go here */}
              <div className="tool-panel__element">
                <div className="tool-panel__element-preview">
                  <div className="element-preview element-preview--text">T</div>
                </div>
                <span className="tool-panel__element-label">Heading</span>
              </div>
              
              <div className="tool-panel__element">
                <div className="tool-panel__element-preview">
                  <div className="element-preview element-preview--text element-preview--body">abc</div>
                </div>
                <span className="tool-panel__element-label">Body Text</span>
              </div>
              
              <div className="tool-panel__element">
                <div className="tool-panel__element-preview">
                  <div className="element-preview element-preview--shape element-preview--rect"></div>
                </div>
                <span className="tool-panel__element-label">Rectangle</span>
              </div>
              
              <div className="tool-panel__element">
                <div className="tool-panel__element-preview">
                  <div className="element-preview element-preview--shape element-preview--circle"></div>
                </div>
                <span className="tool-panel__element-label">Circle</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};