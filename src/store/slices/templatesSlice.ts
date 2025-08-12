import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { CVTemplate, TemplateState } from '@/types';
import { allTemplates } from '@data/templates';

const initialState: TemplateState = {
  templates: [],
  selectedTemplate: null,
  loading: false,
  error: null,
  filters: {
    category: [],
    industry: [],
    searchQuery: ''
  }
};

export const loadTemplates = createAsyncThunk(
  'templates/loadTemplates',
  async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return allTemplates;
  }
);

export const loadTemplate = createAsyncThunk(
  'templates/loadTemplate',
  async (template: CVTemplate) => {
    // Simulate loading template data
    await new Promise(resolve => setTimeout(resolve, 500));
    return template;
  }
);

const templatesSlice = createSlice({
  name: 'templates',
  initialState,
  reducers: {
    setTemplateFilters: (state, action: PayloadAction<TemplateState['filters']>) => {
      state.filters = action.payload;
    },
    
    clearSelectedTemplate: (state) => {
      state.selectedTemplate = null;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTemplates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTemplates.fulfilled, (state, action) => {
        state.loading = false;
        state.templates = action.payload;
      })
      .addCase(loadTemplates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load templates';
      })
      .addCase(loadTemplate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTemplate.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTemplate = action.payload;
      })
      .addCase(loadTemplate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load template';
      });
  }
});

export const { setTemplateFilters, clearSelectedTemplate, setError } = templatesSlice.actions;
export default templatesSlice.reducer;