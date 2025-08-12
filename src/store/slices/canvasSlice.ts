import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { nanoid } from 'nanoid';
import { CanvasState, CanvasObject, CanvasLayer, Point, Size } from '@/types';
import { CANVAS_CONFIG } from '@utils/constants';

const initialState: CanvasState = {
  canvas: {
    dimensions: {
      width: CANVAS_CONFIG.DEFAULT_WIDTH,
      height: CANVAS_CONFIG.DEFAULT_HEIGHT
    },
    zoom: 1,
    viewport: { x: 0, y: 0 },
    backgroundColor: '#ffffff'
  },
  objects: {
    byId: {},
    allIds: []
  },
  layers: {
    byId: {
      'background': {
        id: 'background',
        name: 'Background',
        visible: true,
        locked: true,
        objects: [],
        zIndex: 0
      },
      'content': {
        id: 'content',
        name: 'Content',
        visible: true,
        locked: false,
        objects: [],
        zIndex: 1
      }
    },
    allIds: ['background', 'content']
  },
  selection: {
    selectedIds: [],
    clipboard: []
  },
  history: {
    past: [],
    present: {} as CanvasState,
    future: []
  }
};

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    addObject: (state, action: PayloadAction<Omit<CanvasObject, 'id'>>) => {
      const id = nanoid();
      const object: CanvasObject = {
        ...action.payload,
        id,
        layerId: action.payload.layerId || 'content'
      };
      
      state.objects.byId[id] = object;
      state.objects.allIds.push(id);
      
      // Add to layer
      const layer = state.layers.byId[object.layerId];
      if (layer) {
        layer.objects.push(id);
      }
    },
    
    updateObject: (state, action: PayloadAction<{ id: string; updates: Partial<CanvasObject> }>) => {
      const { id, updates } = action.payload;
      if (state.objects.byId[id]) {
        Object.assign(state.objects.byId[id], updates);
      }
    },
    
    deleteObjects: (state, action: PayloadAction<string[]>) => {
      action.payload.forEach(id => {
        const object = state.objects.byId[id];
        if (object) {
          // Remove from layer
          const layer = state.layers.byId[object.layerId];
          if (layer) {
            layer.objects = layer.objects.filter(objId => objId !== id);
          }
          
          // Remove from objects
          delete state.objects.byId[id];
          state.objects.allIds = state.objects.allIds.filter(objId => objId !== id);
        }
      });
      
      // Clear selection
      state.selection.selectedIds = state.selection.selectedIds.filter(
        id => !action.payload.includes(id)
      );
    },
    
    duplicateObjects: (state, action: PayloadAction<string[]>) => {
      const newObjects: CanvasObject[] = [];
      
      action.payload.forEach(id => {
        const original = state.objects.byId[id];
        if (original) {
          const duplicated: CanvasObject = {
            ...original,
            id: nanoid(),
            x: original.x + 10,
            y: original.y + 10
          };
          
          state.objects.byId[duplicated.id] = duplicated;
          state.objects.allIds.push(duplicated.id);
          newObjects.push(duplicated);
          
          // Add to layer
          const layer = state.layers.byId[duplicated.layerId];
          if (layer) {
            layer.objects.push(duplicated.id);
          }
        }
      });
      
      // Select the duplicated objects
      state.selection.selectedIds = newObjects.map(obj => obj.id);
    },
    
    setSelection: (state, action: PayloadAction<string[]>) => {
      state.selection.selectedIds = action.payload;
    },
    
    addToSelection: (state, action: PayloadAction<string>) => {
      if (!state.selection.selectedIds.includes(action.payload)) {
        state.selection.selectedIds.push(action.payload);
      }
    },
    
    removeFromSelection: (state, action: PayloadAction<string>) => {
      state.selection.selectedIds = state.selection.selectedIds.filter(
        id => id !== action.payload
      );
    },
    
    clearSelection: (state) => {
      state.selection.selectedIds = [];
    },
    
    setClipboard: (state, action: PayloadAction<CanvasObject[]>) => {
      state.selection.clipboard = action.payload;
    },
    
    setCanvasZoom: (state, action: PayloadAction<number>) => {
      state.canvas.zoom = Math.max(
        CANVAS_CONFIG.MIN_ZOOM,
        Math.min(CANVAS_CONFIG.MAX_ZOOM, action.payload)
      );
    },
    
    setCanvasViewport: (state, action: PayloadAction<Point>) => {
      state.canvas.viewport = action.payload;
    },
    
    setCanvasDimensions: (state, action: PayloadAction<Size>) => {
      state.canvas.dimensions = action.payload;
    },
    
    setCanvasBackground: (state, action: PayloadAction<string>) => {
      state.canvas.backgroundColor = action.payload;
    },
    
    addLayer: (state, action: PayloadAction<Omit<CanvasLayer, 'id'>>) => {
      const id = nanoid();
      const layer: CanvasLayer = { ...action.payload, id };
      
      state.layers.byId[id] = layer;
      state.layers.allIds.push(id);
    },
    
    updateLayer: (state, action: PayloadAction<{ id: string; updates: Partial<CanvasLayer> }>) => {
      const { id, updates } = action.payload;
      if (state.layers.byId[id]) {
        Object.assign(state.layers.byId[id], updates);
      }
    },
    
    deleteLayer: (state, action: PayloadAction<string>) => {
      const layerId = action.payload;
      const layer = state.layers.byId[layerId];
      
      if (layer && layer.id !== 'background' && layer.id !== 'content') {
        // Move objects to content layer
        layer.objects.forEach(objectId => {
          const object = state.objects.byId[objectId];
          if (object) {
            object.layerId = 'content';
            state.layers.byId.content.objects.push(objectId);
          }
        });
        
        delete state.layers.byId[layerId];
        state.layers.allIds = state.layers.allIds.filter(id => id !== layerId);
      }
    },
    
    reorderLayers: (state, action: PayloadAction<string[]>) => {
      state.layers.allIds = action.payload;
      // Update zIndex based on order
      action.payload.forEach((layerId, index) => {
        const layer = state.layers.byId[layerId];
        if (layer) {
          layer.zIndex = index;
        }
      });
    },
    
    loadCanvasFromTemplate: (state, action: PayloadAction<CanvasState>) => {
      return action.payload;
    },
    
    clearCanvas: (state) => {
      state.objects.byId = {};
      state.objects.allIds = [];
      state.selection.selectedIds = [];
      
      // Reset layers objects
      Object.values(state.layers.byId).forEach(layer => {
        layer.objects = [];
      });
    }
  }
});

export const {
  addObject,
  updateObject,
  deleteObjects,
  duplicateObjects,
  setSelection,
  addToSelection,
  removeFromSelection,
  clearSelection,
  setClipboard,
  setCanvasZoom,
  setCanvasViewport,
  setCanvasDimensions,
  setCanvasBackground,
  addLayer,
  updateLayer,
  deleteLayer,
  reorderLayers,
  loadCanvasFromTemplate,
  clearCanvas
} = canvasSlice.actions;

export default canvasSlice.reducer;