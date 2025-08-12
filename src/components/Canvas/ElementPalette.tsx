import { DraggableElement } from './DraggableElement';
import * as clsx from 'clsx';
import { Button } from '@components/UI/Button';
import './ElementPalette.scss';
import { useState } from 'react';

interface ElementItem {
  id: string;
  name: string;
  category: 'text' | 'shapes' | 'media';
  icon: React.ReactNode;
  preview: React.ReactNode;
}

const elementItems: ElementItem[] = [
  // Text Elements
  {
    id: 'text-heading',
    name: 'Heading',
    category: 'text',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 12h12M6 20V4m12 16V4"/>
      </svg>
    ),
    preview: <div className="element-preview__text element-preview__text--heading">Heading</div>
  },
  {
    id: 'text-body',
    name: 'Body Text',
    category: 'text',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 12h-4M14 16h-4M6 20V4h12v16H6z"/>
      </svg>
    ),
    preview: <div className="element-preview__text element-preview__text--body">Body Text</div>
  },
  {
    id: 'text-bullet',
    name: 'Bullet List',
    category: 'text',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="8" y1="6" x2="21" y2="6"/>
        <line x1="8" y1="12" x2="21" y2="12"/>
        <line x1="8" y1="18" x2="21" y2="18"/>
        <circle cx="4" cy="6" r="1"/>
        <circle cx="4" cy="12" r="1"/>
        <circle cx="4" cy="18" r="1"/>
      </svg>
    ),
    preview: (
      <div className="element-preview__list">
        <div>• Item 1</div>
        <div>• Item 2</div>
      </div>
    )
  },

  // Shape Elements
  {
    id: 'shape-rectangle',
    name: 'Rectangle',
    category: 'shapes',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
      </svg>
    ),
    preview: <div className="element-preview__shape element-preview__shape--rectangle"></div>
  },
  {
    id: 'shape-circle',
    name: 'Circle',
    category: 'shapes',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
      </svg>
    ),
    preview: <div className="element-preview__shape element-preview__shape--circle"></div>
  },
  {
    id: 'shape-line',
    name: 'Line',
    category: 'shapes',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
    ),
    preview: <div className="element-preview__shape element-preview__shape--line"></div>
  },

  // Media Elements
  {
    id: 'media-image',
    name: 'Image',
    category: 'media',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21,15 16,10 5,21"/>
      </svg>
    ),
    preview: (
      <div className="element-preview__media">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21,15 16,10 5,21"/>
        </svg>
      </div>
    )
  }
];

export const ElementPalette: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('text');

  const categories = [
    { id: 'text', name: 'Text', icon: '📝' },
    { id: 'shapes', name: 'Shapes', icon: '🔺' },
    { id: 'media', name: 'Media', icon: '🖼️' }
  ];

  const filteredElements = elementItems.filter(item => 
    activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <div className="element-palette">
      <div className="element-palette__categories">
        {categories.map(category => (
          <button
            key={category.id}
            className={clsx('element-palette__category', {
              'element-palette__category--active': activeCategory === category.id
            })}
            onClick={() => setActiveCategory(category.id)}
          >
            <span className="element-palette__category-icon">{category.icon}</span>
            <span className="element-palette__category-name">{category.name}</span>
          </button>
        ))}
      </div>

      <div className="element-palette__elements">
        {filteredElements.map(element => (
          <DraggableElement
            key={element.id}
            id={element.id}
            className="element-palette__element"
            preview={element.preview}
          >
            <div className="element-palette__element-content">
              <div className="element-palette__element-icon">
                {element.icon}
              </div>
              <span className="element-palette__element-name">
                {element.name}
              </span>
            </div>
          </DraggableElement>
        ))}
      </div>
    </div>
  );
};