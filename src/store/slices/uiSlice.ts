import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState, Tool } from '@/types';

const initialState: UIState = {
  activeTool: 'select',
  sidebarCollapsed: false,
  propertyPanelVisible: true,
  templateGalleryVisible: false,
  loading: false,
  error: null,
  modals: {
    export: false,
    save: false,
    load: false,
    imageUpload: false
  }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTool: (state, action: PayloadAction<Tool>) => {
      state.activeTool = action.payload;
    },
    
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    
    togglePropertyPanel: (state) => {
      state.propertyPanelVisible = !state.propertyPanelVisible;
    },
    
    setPropertyPanelVisible: (state, action: PayloadAction<boolean>) => {
      state.propertyPanelVisible = action.payload;
    },
    
    toggleTemplateGallery: (state) => {
      state.templateGalleryVisible = !state.templateGalleryVisible;
    },
    
    setTemplateGalleryVisible: (state, action: PayloadAction<boolean>) => {
      state.templateGalleryVisible = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    openModal: (state, action: PayloadAction<keyof UIState['modals']>) => {
      state.modals[action.payload] = true;
    },
    
    closeModal: (state, action: PayloadAction<keyof UIState['modals']>) => {
      state.modals[action.payload] = false;
    },
    
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(key => {
        state.modals[key as keyof UIState['modals']] = false;
      });
    }
  }
});

export const {
  setActiveTool,
  toggleSidebar,
  setSidebarCollapsed,
  togglePropertyPanel,
  setPropertyPanelVisible,
  toggleTemplateGallery,
  setTemplateGalleryVisible,
  setLoading,
  setError,
  openModal,
  closeModal,
  closeAllModals
} = uiSlice.actions;

export default uiSlice.reducer;