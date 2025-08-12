// import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from '@components/UI/Button';
import { WorkExperience } from '@/types';
import * as clsx from 'clsx';
import './SortableExperienceItem.scss';

interface SortableExperienceItemProps {
  experience: WorkExperience;
  expanded: boolean;
  onToggleExpanded: () => void;
  onUpdate: (updates: Partial<WorkExperience>) => void;
  onDelete: () => void;
}

export const SortableExperienceItem: React.FC<SortableExperienceItemProps> = ({
  experience,
  expanded,
  onToggleExpanded,
  onUpdate,
  onDelete
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: experience.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleFieldChange = (field: keyof WorkExperience, value: any) => {
    onUpdate({ [field]: value });
  };

  const handleCurrentToggle = (current: boolean) => {
    onUpdate({
      current,
      endDate: current ? '' : experience.endDate
    });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx('sortable-experience-item', {
        'sortable-experience-item--dragging': isDragging,
        'sortable-experience-item--expanded': expanded
      })}
    >
      <div className="sortable-experience-item__header">
        <button
          className="sortable-experience-item__drag-handle"
          {...attributes}
          {...listeners}
          aria-label="Drag to reorder"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        <div className="sortable-experience-item__summary" onClick={onToggleExpanded}>
          <h4 className="sortable-experience-item__title">
            {experience.jobTitle || 'Untitled Position'}
          </h4>
          <p className="sortable-experience-item__company">
            {experience.company || 'Company Name'}
          </p>
        </div>

        <div className="sortable-experience-item__actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleExpanded}
            aria-label={expanded ? 'Collapse' : 'Expand'}
          >
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              className={clsx('sortable-experience-item__expand-icon', {
                'sortable-experience-item__expand-icon--expanded': expanded
              })}
            >
              <polyline points="6,9 12,15 18,9"/>
            </svg>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            aria-label="Delete experience"
            className="sortable-experience-item__delete"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3,6 5,6 21,6"/>
              <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"/>
            </svg>
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="sortable-experience-item__form">
          <div className="sortable-experience-item__row">
            <div className="sortable-experience-item__field">
              <label className="sortable-experience-item__label">Job Title *</label>
              <input
                type="text"
                className="input"
                value={experience.jobTitle}
                onChange={(e) => handleFieldChange('jobTitle', e.target.value)}
                placeholder="Software Engineer"
              />
            </div>

            <div className="sortable-experience-item__field">
              <label className="sortable-experience-item__label">Company *</label>
              <input
                type="text"
                className="input"
                value={experience.company}
                onChange={(e) => handleFieldChange('company', e.target.value)}
                placeholder="Tech Corp"
              />
            </div>
          </div>

          <div className="sortable-experience-item__row">
            <div className="sortable-experience-item__field">
              <label className="sortable-experience-item__label">Location</label>
              <input
                type="text"
                className="input"
                value={experience.location}
                onChange={(e) => handleFieldChange('location', e.target.value)}
                placeholder="San Francisco, CA"
              />
            </div>
          </div>

          <div className="sortable-experience-item__row">
            <div className="sortable-experience-item__field">
              <label className="sortable-experience-item__label">Start Date *</label>
              <input
                type="month"
                className="input"
                value={experience.startDate}
                onChange={(e) => handleFieldChange('startDate', e.target.value)}
              />
            </div>

            <div className="sortable-experience-item__field">
              <label className="sortable-experience-item__label">End Date</label>
              <input
                type="month"
                className="input"
                value={experience.endDate}
                onChange={(e) => handleFieldChange('endDate', e.target.value)}
                disabled={experience.current}
              />
            </div>

            <div className="sortable-experience-item__field sortable-experience-item__field--checkbox">
              <label className="sortable-experience-item__checkbox">
                <input
                  type="checkbox"
                  checked={experience.current}
                  onChange={(e) => handleCurrentToggle(e.target.checked)}
                />
                <span className="sortable-experience-item__checkbox-text">
                  I currently work here
                </span>
              </label>
            </div>
          </div>

          <div className="sortable-experience-item__field">
            <label className="sortable-experience-item__label">Description</label>
            <textarea
              className="input sortable-experience-item__textarea"
              value={experience.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              placeholder="Describe your responsibilities and achievements..."
              rows={4}
            />
          </div>
        </div>
      )}
    </div>
  );
};