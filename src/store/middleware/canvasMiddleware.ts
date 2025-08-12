import { Middleware } from '@reduxjs/toolkit';
import { RootState } from '../index';

export const canvasMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  const result = next(action);
  
  // Handle canvas-specific actions
  if (action.type.startsWith('canvas/')) {
    const state = store.getState();
    
    // Sync with external canvas instance if needed
    if (typeof window !== 'undefined' && (window as any).fabricCanvas) {
      const fabricCanvas = (window as any).fabricCanvas;
      
      // Prevent infinite loops
      if (!action.meta?.fromCanvas) {
        syncReduxToFabric(state.canvas, fabricCanvas);
      }
    }
  }
  
  return result;
};

const syncReduxToFabric = (canvasState: any, fabricCanvas: any) => {
  // Implementation would sync Redux state to Fabric.js canvas
  // This is a simplified version
  console.log('Syncing Redux to Fabric.js', canvasState);
};