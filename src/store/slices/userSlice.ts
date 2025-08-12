import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserData, WorkExperience, Education, Skill, Language, CustomSection } from '@/types';
import { nanoid } from 'nanoid';

const initialState: UserData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    linkedin: '',
    photo: ''
  },
  experience: [],
  education: [],
  skills: [],
  languages: [],
  customSections: []
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updatePersonalInfo: (state, action: PayloadAction<Partial<UserData['personalInfo']>>) => {
      state.personalInfo = { ...state.personalInfo, ...action.payload };
    },

    addExperience: (state, action: PayloadAction<Omit<WorkExperience, 'id'>>) => {
      const experience: WorkExperience = {
        ...action.payload,
        id: nanoid()
      };
      state.experience.push(experience);
    },

    updateExperience: (state, action: PayloadAction<{ id: string; updates: Partial<WorkExperience> }>) => {
      const { id, updates } = action.payload;
      const index = state.experience.findIndex(exp => exp.id === id);
      if (index !== -1) {
        state.experience[index] = { ...state.experience[index], ...updates };
      }
    },

    deleteExperience: (state, action: PayloadAction<string>) => {
      state.experience = state.experience.filter(exp => exp.id !== action.payload);
    },

    reorderExperience: (state, action: PayloadAction<string[]>) => {
      const orderedExperience = action.payload.map(id => 
        state.experience.find(exp => exp.id === id)
      ).filter(Boolean) as WorkExperience[];
      state.experience = orderedExperience;
    },

    addEducation: (state, action: PayloadAction<Omit<Education, 'id'>>) => {
      const education: Education = {
        ...action.payload,
        id: nanoid()
      };
      state.education.push(education);
    },

    updateEducation: (state, action: PayloadAction<{ id: string; updates: Partial<Education> }>) => {
      const { id, updates } = action.payload;
      const index = state.education.findIndex(edu => edu.id === id);
      if (index !== -1) {
        state.education[index] = { ...state.education[index], ...updates };
      }
    },

    deleteEducation: (state, action: PayloadAction<string>) => {
      state.education = state.education.filter(edu => edu.id !== action.payload);
    },

    addSkill: (state, action: PayloadAction<Omit<Skill, 'id'>>) => {
      const skill: Skill = {
        ...action.payload,
        id: nanoid()
      };
      state.skills.push(skill);
    },

    updateSkill: (state, action: PayloadAction<{ id: string; updates: Partial<Skill> }>) => {
      const { id, updates } = action.payload;
      const index = state.skills.findIndex(skill => skill.id === id);
      if (index !== -1) {
        state.skills[index] = { ...state.skills[index], ...updates };
      }
    },

    deleteSkill: (state, action: PayloadAction<string>) => {
      state.skills = state.skills.filter(skill => skill.id !== action.payload);
    },

    addLanguage: (state, action: PayloadAction<Omit<Language, 'id'>>) => {
      const language: Language = {
        ...action.payload,
        id: nanoid()
      };
      state.languages.push(language);
    },

    updateLanguage: (state, action: PayloadAction<{ id: string; updates: Partial<Language> }>) => {
      const { id, updates } = action.payload;
      const index = state.languages.findIndex(lang => lang.id === id);
      if (index !== -1) {
        state.languages[index] = { ...state.languages[index], ...updates };
      }
    },

    deleteLanguage: (state, action: PayloadAction<string>) => {
      state.languages = state.languages.filter(lang => lang.id !== action.payload);
    },

    addCustomSection: (state, action: PayloadAction<Omit<CustomSection, 'id'>>) => {
      const customSection: CustomSection = {
        ...action.payload,
        id: nanoid()
      };
      state.customSections.push(customSection);
    },

    updateCustomSection: (state, action: PayloadAction<{ id: string; updates: Partial<CustomSection> }>) => {
      const { id, updates } = action.payload;
      const index = state.customSections.findIndex(section => section.id === id);
      if (index !== -1) {
        state.customSections[index] = { ...state.customSections[index], ...updates };
      }
    },

    deleteCustomSection: (state, action: PayloadAction<string>) => {
      state.customSections = state.customSections.filter(section => section.id !== action.payload);
    },

    loadUserData: (state, action: PayloadAction<UserData>) => {
      return action.payload;
    },

    clearUserData: () => {
      return initialState;
    },

    importUserDataFromJSON: (state, action: PayloadAction<string>) => {
      try {
        const userData = JSON.parse(action.payload) as UserData;
        // Validate and sanitize imported data
        return {
          personalInfo: userData.personalInfo || initialState.personalInfo,
          experience: userData.experience || [],
          education: userData.education || [],
          skills: userData.skills || [],
          languages: userData.languages || [],
          customSections: userData.customSections || []
        };
      } catch (error) {
        console.error('Failed to import user data:', error);
        return state;
      }
    }
  }
});

export const {
  updatePersonalInfo,
  addExperience,
  updateExperience,
  deleteExperience,
  reorderExperience,
  addEducation,
  updateEducation,
  deleteEducation,
  addSkill,
  updateSkill,
  deleteSkill,
  addLanguage,
  updateLanguage,
  deleteLanguage,
  addCustomSection,
  updateCustomSection,
  deleteCustomSection,
  loadUserData,
  clearUserData,
  importUserDataFromJSON
} = userSlice.actions;

export default userSlice.reducer;