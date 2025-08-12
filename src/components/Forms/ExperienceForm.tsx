import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { 
  addExperience, 
  updateExperience, 
  deleteExperience, 
  reorderExperience 
} from '@store/slices/userSlice';
import { Button } from '@components/UI/Button';
import { WorkExperience } from '@/types';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableExperienceItem } from './SortableExperienceItem';
import './ExperienceForm.scss';

export const ExperienceForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const experiences = useAppSelector(state => state.user.experience);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const handleAddExperience = () => {
    const newExperience: Omit<WorkExperience, 'id'> = {
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    dispatch(addExperience(newExperience));
  };

  const handleUpdateExperience = (id: string, updates: Partial<WorkExperience>) => {
    dispatch(updateExperience({ id, updates }));
  };

  const handleDeleteExperience = (id: string) => {
    dispatch(deleteExperience(id));
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = experiences.findIndex(exp => exp.id === active.id);
      const newIndex = experiences.findIndex(exp => exp.id === over.id);
      
      const newOrder = arrayMove(experiences, oldIndex, newIndex);
      dispatch(reorderExperience(newOrder.map(exp => exp.id)));
    }
  };

  return (
    <div className="experience-form">
      <div className="experience-form__header">
        <h3 className="experience-form__title">Work Experience</h3>
        <Button
          variant="primary"
          size="sm"
          onClick={handleAddExperience}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          }
        >
          Add Experience
        </Button>
      </div>

      {experiences.length === 0 ? (
        <div className="experience-form__empty">
          <p>No work experience added yet. Click "Add Experience" to get started.</p>
        </div>
      ) : (
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={experiences.map(exp => exp.id)} strategy={verticalListSortingStrategy}>
            <div className="experience-form__list">
              {experiences.map((experience) => (
                <SortableExperienceItem
                  key={experience.id}
                  experience={experience}
                  expanded={expandedItems.has(experience.id)}
                  onToggleExpanded={() => toggleExpanded(experience.id)}
                  onUpdate={(updates) => handleUpdateExperience(experience.id, updates)}
                  onDelete={() => handleDeleteExperience(experience.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
};