import { CVTemplate } from '@/types';
import { modernTemplates } from './modern';
import { professionalTemplates } from './professional';
import { creativeTemplates } from './creative';

export const allTemplates: CVTemplate[] = [
  ...modernTemplates,
  ...professionalTemplates,
  ...creativeTemplates
];

export const getTemplateById = (id: string): CVTemplate | undefined => {
  return allTemplates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string): CVTemplate[] => {
  return allTemplates.filter(template => template.category === category);
};

export const getTemplatesByIndustry = (industry: string): CVTemplate[] => {
  return allTemplates.filter(template => 
    template.industry.includes(industry)
  );
};

export const searchTemplates = (query: string): CVTemplate[] => {
  const lowercaseQuery = query.toLowerCase();
  return allTemplates.filter(template =>
    template.name.toLowerCase().includes(lowercaseQuery) ||
    template.description.toLowerCase().includes(lowercaseQuery) ||
    template.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};