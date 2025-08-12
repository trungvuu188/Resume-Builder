import { useEffect, useCallback } from 'react';
import { useCanvas } from './useCanvas';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { 
  deleteObjects, 
  duplicateObjects, 
  setClipboard 
} from '@store/slices/canvasSlice';
import { KEYBOARD_SHORTCUTS } from '@utils/constants';

export const useKeyboardShortcuts = () => {
  const dispatch = useAppDispatch();
  const { fabricCanvas, deleteSelected, duplicateSelected } = useCanvas();
  const { selectedIds, byId, clipboard } = useAppSelector(state => state.canvas.objects);

  const copySelected = useCallback(() => {
    const selectedObjects = selectedIds.map(id => byId[id]).filter(Boolean);
    if (selectedObjects.length > 0) {
      dispatch(setClipboard(selectedObjects));
      
      // Also copy to system clipboard as JSON
      const clipboardData = {
        type: 'cv-builder-objects',
        objects: selectedObjects,
        timestamp: Date.now()
      };
      
      if (navigator.clipboard) {
        navigator.clipboard.writeText(JSON.stringify(clipboardData));
      }
    }
  }, [selectedIds, byId, dispatch]);

  const pasteObjects = useCallback(async () => {
    if (clipboard.length > 0) {
      // Paste from internal clipboard
      const pastedIds = clipboard.map(obj => obj.id);
      dispatch(duplicateObjects(pastedIds));
    } else {
      // Try to paste from system clipboard
      try {
        if (navigator.clipboard) {
          const text = await navigator.clipboard.readText();
          const clipboardData = JSON.parse(text);
          
          if (clipboardData.type === 'cv-builder-objects') {
            dispatch(setClipboard(clipboardData.objects));
            const pastedIds = clipboardData.objects.map((obj: any) => obj.id);
            dispatch(duplicateObjects(pastedIds));
          }
        }
      } catch (error) {
        console.warn('Failed to paste from clipboard:', error);
      }
    }
  }, [clipboard, dispatch]);

  const selectAll = useCallback(() => {
    if (fabricCanvas) {
      const allObjects = fabricCanvas.getObjects();
      allObjects.forEach(obj => fabricCanvas.setActiveObject(obj));
    }
  }, [fabricCanvas]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Don't handle shortcuts when typing in inputs
    if (event.target instanceof HTMLInputElement || 
        event.target instanceof HTMLTextAreaElement ||
        (event.target as HTMLElement).contentEditable === 'true') {
      return;
    }

    const { ctrlKey, metaKey, key } = event;
    const isModifier = ctrlKey || metaKey;

    switch (true) {
      case key === 'Delete' || key === 'Backspace':
        event.preventDefault();
        deleteSelected();
        break;

      case isModifier && key === 'c':
        event.preventDefault();
        copySelected();
        break;

      case isModifier && key === 'v':
        event.preventDefault();
        pasteObjects();
        break;

      case isModifier && key === 'x':
        event.preventDefault();
        copySelected();
        deleteSelected();
        break;

      case isModifier && key === 'd':
        event.preventDefault();
        duplicateSelected();
        break;

      case isModifier && key === 'a':
        event.preventDefault();
        selectAll();
        break;

      case isModifier && key === '=':
      case isModifier && key === '+':
        event.preventDefault();
        // Zoom in handled by canvas
        break;

      case isModifier && key === '-':
        event.preventDefault();
        // Zoom out handled by canvas
        break;

      case key === 'Escape':
        event.preventDefault();
        if (fabricCanvas) {
          fabricCanvas.discardActiveObject();
          fabricCanvas.requestRenderAll();
        }
        break;

      default:
        break;
    }
  }, [copySelected, pasteObjects, deleteSelected, duplicateSelected, selectAll, fabricCanvas]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return {
    copySelected,
    pasteObjects,
    selectAll
  };
};