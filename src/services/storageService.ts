import { UserData, CanvasState } from '@/types';

export interface SavedProject {
  id: string;
  name: string;
  templateId: string;
  canvasState: CanvasState;
  userData: UserData;
  createdAt: string;
  updatedAt: string;
  thumbnail?: string;
}

export class StorageService {
  private static readonly PROJECTS_KEY = 'cv-builder-projects';
  private static readonly USER_DATA_KEY = 'cv-builder-user-data';
  private static readonly SETTINGS_KEY = 'cv-builder-settings';

  // Project Management
  static async saveProject(project: Omit<SavedProject, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const projects = await this.getAllProjects();
      const projectId = `project-${Date.now()}`;
      
      const newProject: SavedProject = {
        ...project,
        id: projectId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      projects.push(newProject);
      localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));
      
      return projectId;
    } catch (error) {
      console.error('Failed to save project:', error);
      throw new Error('Failed to save project');
    }
  }

  static async updateProject(projectId: string, updates: Partial<SavedProject>): Promise<void> {
    try {
      const projects = await this.getAllProjects();
      const projectIndex = projects.findIndex(p => p.id === projectId);
      
      if (projectIndex === -1) {
        throw new Error('Project not found');
      }

      projects[projectIndex] = {
        ...projects[projectIndex],
        ...updates,
        updatedAt: new Date().toISOString()
      };

      localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));
    } catch (error) {
      console.error('Failed to update project:', error);
      throw new Error('Failed to update project');
    }
  }

  static async getProject(projectId: string): Promise<SavedProject | null> {
    try {
      const projects = await this.getAllProjects();
      return projects.find(p => p.id === projectId) || null;
    } catch (error) {
      console.error('Failed to get project:', error);
      return null;
    }
  }

  static async getAllProjects(): Promise<SavedProject[]> {
    try {
      const projectsJson = localStorage.getItem(this.PROJECTS_KEY);
      return projectsJson ? JSON.parse(projectsJson) : [];
    } catch (error) {
      console.error('Failed to get projects:', error);
      return [];
    }
  }

  static async deleteProject(projectId: string): Promise<void> {
    try {
      const projects = await this.getAllProjects();
      const filteredProjects = projects.filter(p => p.id !== projectId);
      localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(filteredProjects));
    } catch (error) {
      console.error('Failed to delete project:', error);
      throw new Error('Failed to delete project');
    }
  }

  // User Data Management
  static async saveUserData(userData: UserData): Promise<void> {
    try {
      localStorage.setItem(this.USER_DATA_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Failed to save user data:', error);
      throw new Error('Failed to save user data');
    }
  }

  static async getUserData(): Promise<UserData | null> {
    try {
      const userDataJson = localStorage.getItem(this.USER_DATA_KEY);
      return userDataJson ? JSON.parse(userDataJson) : null;
    } catch (error) {
      console.error('Failed to get user data:', error);
      return null;
    }
  }

  static async clearUserData(): Promise<void> {
    try {
      localStorage.removeItem(this.USER_DATA_KEY);
    } catch (error) {
      console.error('Failed to clear user data:', error);
      throw new Error('Failed to clear user data');
    }
  }

  // Settings Management
  static async saveSettings(settings: Record<string, any>): Promise<void> {
    try {
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings:', error);
      throw new Error('Failed to save settings');
    }
  }

  static async getSettings(): Promise<Record<string, any>> {
    try {
      const settingsJson = localStorage.getItem(this.SETTINGS_KEY);
      return settingsJson ? JSON.parse(settingsJson) : {};
    } catch (error) {
      console.error('Failed to get settings:', error);
      return {};
    }
  }

  // Export/Import
  static async exportProject(projectId: string): Promise<string> {
    try {
      const project = await this.getProject(projectId);
      if (!project) {
        throw new Error('Project not found');
      }
      
      return JSON.stringify(project, null, 2);
    } catch (error) {
      console.error('Failed to export project:', error);
      throw new Error('Failed to export project');
    }
  }

  static async importProject(projectData: string): Promise<string> {
    try {
      const project = JSON.parse(projectData) as SavedProject;
      
      // Validate project structure
      if (!project.name || !project.canvasState || !project.userData) {
        throw new Error('Invalid project data');
      }

      // Remove existing ID to create new project
      const { id, createdAt, updatedAt, ...projectWithoutId } = project;
      
      return await this.saveProject(projectWithoutId);
    } catch (error) {
      console.error('Failed to import project:', error);
      throw new Error('Failed to import project');
    }
  }

  // Utility Methods
  static async getStorageUsage(): Promise<{ used: number; available: number }> {
    try {
      const projects = await this.getAllProjects();
      const userData = await this.getUserData();
      const settings = await this.getSettings();
      
      const projectsSize = JSON.stringify(projects).length;
      const userDataSize = JSON.stringify(userData).length;
      const settingsSize = JSON.stringify(settings).length;
      
      const used = projectsSize + userDataSize + settingsSize;
      const available = 5 * 1024 * 1024; // 5MB (typical localStorage limit)
      
      return { used, available };
    } catch (error) {
      console.error('Failed to calculate storage usage:', error);
      return { used: 0, available: 0 };
    }
  }

  static async clearAllData(): Promise<void> {
    try {
      localStorage.removeItem(this.PROJECTS_KEY);
      localStorage.removeItem(this.USER_DATA_KEY);
      localStorage.removeItem(this.SETTINGS_KEY);
    } catch (error) {
      console.error('Failed to clear all data:', error);
      throw new Error('Failed to clear all data');
    }
  }
}