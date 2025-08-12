import { useState, useEffect, useMemo } from 'react';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { loadTemplate, setTemplateFilters } from '@store/slices/templatesSlice';
import { TemplateCard } from './TemplateCard';
import { TemplateFilters } from './TemplateFilters';
import { Button } from '@components/UI/Button';
import { searchTemplates, getTemplatesByCategory } from '@data/templates';
import { CVTemplate } from '@/types';
import * as clsx from 'clsx';
import './TemplateGallery.scss';

export const TemplateGallery: React.FC = () => {
  const dispatch = useAppDispatch();
  const { templates, loading, filters } = useAppSelector(state => state.templates);
  const [localSearchQuery, setLocalSearchQuery] = useState('');

  // Filter templates based on current filters
  const filteredTemplates = useMemo(() => {
    let result = templates;

    // Apply category filter
    if (filters.category.length > 0) {
      result = result.filter(template => 
        filters.category.includes(template.category)
      );
    }

    // Apply industry filter
    if (filters.industry.length > 0) {
      result = result.filter(template =>
        template.industry.some(industry => 
          filters.industry.includes(industry)
        )
      );
    }

    // Apply search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(template =>
        template.name.toLowerCase().includes(query) ||
        template.description.toLowerCase().includes(query) ||
        template.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [templates, filters]);

  // Group templates by category for display
  const templatesByCategory = useMemo(() => {
    const grouped: Record<string, CVTemplate[]> = {};
    
    filteredTemplates.forEach(template => {
      if (!grouped[template.category]) {
        grouped[template.category] = [];
      }
      grouped[template.category].push(template);
    });

    return grouped;
  }, [filteredTemplates]);

  const handleTemplateSelect = (template: CVTemplate) => {
    dispatch(loadTemplate(template));
  };

  const handleSearchChange = (query: string) => {
    setLocalSearchQuery(query);
    dispatch(setTemplateFilters({
      ...filters,
      searchQuery: query
    }));
  };

  const handleCategoryFilter = (categories: string[]) => {
    dispatch(setTemplateFilters({
      ...filters,
      category: categories
    }));
  };

  const handleIndustryFilter = (industries: string[]) => {
    dispatch(setTemplateFilters({
      ...filters,
      industry: industries
    }));
  };

  if (loading) {
    return (
      <div className="template-gallery template-gallery--loading">
        <div className="template-gallery__loading">
          <div className="template-gallery__spinner"></div>
          <p>Loading templates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="template-gallery">
      <div className="template-gallery__header">
        <div className="template-gallery__title-section">
          <h1 className="template-gallery__title">Choose a Template</h1>
          <p className="template-gallery__subtitle">
            Select a professional template to get started with your CV
          </p>
        </div>

        <TemplateFilters
          searchQuery={localSearchQuery}
          selectedCategories={filters.category}
          selectedIndustries={filters.industry}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryFilter}
          onIndustryChange={handleIndustryFilter}
        />
      </div>

      <div className="template-gallery__content">
        {filteredTemplates.length === 0 ? (
          <div className="template-gallery__empty">
            <div className="template-gallery__empty-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <h3>No templates found</h3>
            <p>Try adjusting your filters or search terms</p>
            <Button 
              variant="ghost" 
              onClick={() => dispatch(setTemplateFilters({ category: [], industry: [], searchQuery: '' }))}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          Object.entries(templatesByCategory).map(([category, categoryTemplates]) => (
            <div key={category} className="template-gallery__category-section">
              <h2 className="template-gallery__category-title">
                {category.charAt(0).toUpperCase() + category.slice(1)} Templates
              </h2>
              
              <div className="template-gallery__grid">
                {categoryTemplates.map(template => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onClick={() => handleTemplateSelect(template)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};