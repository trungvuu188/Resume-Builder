import { Button } from '@components/UI/Button';
import { TEMPLATE_CATEGORIES, INDUSTRIES } from '@utils/constants';
import * as clsx from 'clsx';
import './TemplateFilters.scss';

interface TemplateFiltersProps {
  searchQuery: string;
  selectedCategories: string[];
  selectedIndustries: string[];
  onSearchChange: (query: string) => void;
  onCategoryChange: (categories: string[]) => void;
  onIndustryChange: (industries: string[]) => void;
}

export const TemplateFilters: React.FC<TemplateFiltersProps> = ({
  searchQuery,
  selectedCategories,
  selectedIndustries,
  onSearchChange,
  onCategoryChange,
  onIndustryChange
}) => {
  const handleCategoryToggle = (category: string) => {
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    onCategoryChange(newCategories);
  };

  const handleIndustryToggle = (industry: string) => {
    const newIndustries = selectedIndustries.includes(industry)
      ? selectedIndustries.filter(i => i !== industry)
      : [...selectedIndustries, industry];
    onIndustryChange(newIndustries);
  };

  const clearAllFilters = () => {
    onSearchChange('');
    onCategoryChange([]);
    onIndustryChange([]);
  };

  const hasActiveFilters = searchQuery || selectedCategories.length > 0 || selectedIndustries.length > 0;

  return (
    <div className="template-filters">
      <div className="template-filters__search">
        <div className="template-filters__search-container">
          <svg 
            className="template-filters__search-icon" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className="input template-filters__search-input"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              className="template-filters__search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="template-filters__categories">
        <h4 className="template-filters__section-title">Categories</h4>
        <div className="template-filters__button-group">
          {TEMPLATE_CATEGORIES.map((category) => (
            <button
              key={category}
              className={clsx('template-filters__filter-button', {
                'template-filters__filter-button--active': selectedCategories.includes(category)
              })}
              onClick={() => handleCategoryToggle(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="template-filters__industries">
        <h4 className="template-filters__section-title">Industries</h4>
        <div className="template-filters__button-group template-filters__button-group--wrap">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry}
              className={clsx('template-filters__filter-button template-filters__filter-button--small', {
                'template-filters__filter-button--active': selectedIndustries.includes(industry)
              })}
              onClick={() => handleIndustryToggle(industry)}
            >
              {industry}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="template-filters__actions">
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
};