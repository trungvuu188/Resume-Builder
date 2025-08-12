import { CVTemplate, UserData } from '@/types';
import { allTemplates } from '@data/templates';

export class TemplateService {
  static async getAllTemplates(): Promise<CVTemplate[]> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return allTemplates;
  }

  static async getTemplateById(id: string): Promise<CVTemplate | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return allTemplates.find(template => template.id === id) || null;
  }

  static async getTemplatesByCategory(category: string): Promise<CVTemplate[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return allTemplates.filter(template => template.category === category);
  }

  static async getTemplatesByIndustry(industry: string): Promise<CVTemplate[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return allTemplates.filter(template => 
      template.industry.includes(industry)
    );
  }

  static async searchTemplates(query: string): Promise<CVTemplate[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    const lowercaseQuery = query.toLowerCase();
    
    return allTemplates.filter(template =>
      template.name.toLowerCase().includes(lowercaseQuery) ||
      template.description.toLowerCase().includes(lowercaseQuery) ||
      template.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
      template.industry.some(industry => industry.toLowerCase().includes(lowercaseQuery))
    );
  }

  static createCustomTemplate(
    name: string,
    canvasData: any,
    userData?: UserData
  ): CVTemplate {
    return {
      id: `custom-${Date.now()}`,
      name,
      category: 'custom',
      tags: ['custom', 'user-created'],
      thumbnail: '',
      preview: '',
      industry: ['General'],
      description: 'Custom template created by user',
      structure: {
        pages: canvasData.pages || [],
        globalStyles: canvasData.globalStyles || {},
        variables: {}
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  static async saveTemplate(template: CVTemplate): Promise<boolean> {
    // In a real app, this would save to a backend
    try {
      const savedTemplates = JSON.parse(
        localStorage.getItem('savedTemplates') || '[]'
      );
      
      const existingIndex = savedTemplates.findIndex(
        (t: CVTemplate) => t.id === template.id
      );
      
      if (existingIndex >= 0) {
        savedTemplates[existingIndex] = {
          ...template,
          updatedAt: new Date().toISOString()
        };
      } else {
        savedTemplates.push(template);
      }
      
      localStorage.setItem('savedTemplates', JSON.stringify(savedTemplates));
      return true;
    } catch (error) {
      console.error('Failed to save template:', error);
      return false;
    }
  }

  static async getSavedTemplates(): Promise<CVTemplate[]> {
    try {
      const savedTemplates = JSON.parse(
        localStorage.getItem('savedTemplates') || '[]'
      );
      return savedTemplates;
    } catch (error) {
      console.error('Failed to load saved templates:', error);
      return [];
    }
  }

  static async deleteTemplate(templateId: string): Promise<boolean> {
    try {
      const savedTemplates = JSON.parse(
        localStorage.getItem('savedTemplates') || '[]'
      );
      
      const filteredTemplates = savedTemplates.filter(
        (t: CVTemplate) => t.id !== templateId
      );
      
      localStorage.setItem('savedTemplates', JSON.stringify(filteredTemplates));
      return true;
    } catch (error) {
      console.error('Failed to delete template:', error);
      return false;
    }
  }
}