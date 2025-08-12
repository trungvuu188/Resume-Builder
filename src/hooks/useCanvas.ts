import { useRef, useEffect, useCallback, useState } from 'react';
import { Canvas, FabricText, Rect, Circle, Group, ActiveSelection, Point, FabricObject, Textbox } from 'fabric';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { 
  addObject, 
  updateObject, 
  deleteObjects, 
  setSelection,
  setCanvasZoom,
  setCanvasViewport 
} from '@store/slices/canvasSlice';
import { CanvasObject as CanvasObjectType } from '@/types';
import { nanoid } from 'nanoid';

// Extend FabricObject to include id property
declare module 'fabric' {
  interface FabricObject {
    id?: string;
  }
}

export const useCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<Canvas | null>(null);
  const dispatch = useAppDispatch();
  const canvasState = useAppSelector(state => state.canvas);

  // Initialize Fabric.js canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new Canvas(canvasRef.current, {
      width: canvasState.canvas.dimensions.width,
      height: canvasState.canvas.dimensions.height,
      backgroundColor: canvasState.canvas.backgroundColor,
      preserveObjectStacking: true,
      selection: true,
      fireRightClick: true,
      stopContextMenu: true
    });

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
    };
  }, []);

  // Sync canvas events with Redux
  useEffect(() => {
    if (!fabricCanvas) return;

    const handleObjectModified = (e: any) => {
      const target = e.target as FabricObject;
      if (target && target.id) {
        dispatch(updateObject({
          id: target.id,
          updates: {
            x: target.left || 0,
            y: target.top || 0,
            width: target.width || 0,
            height: target.height || 0,
            rotation: target.angle || 0,
            opacity: target.opacity || 1
          }
        }));
      }
    };

    const handleSelectionCreated = (e: any) => {
      const selectedObjects = fabricCanvas.getActiveObjects();
      const selectedIds = selectedObjects.map((obj: FabricObject) => obj.id).filter(Boolean) as string[];
      dispatch(setSelection(selectedIds));
    };

    const handleSelectionUpdated = (e: any) => {
      const selectedObjects = fabricCanvas.getActiveObjects();
      const selectedIds = selectedObjects.map((obj: FabricObject) => obj.id).filter(Boolean) as string[];
      dispatch(setSelection(selectedIds));
    };

    const handleSelectionCleared = () => {
      dispatch(setSelection([]));
    };

    // Fixed: Canvas transform event in v6
    const handleCanvasTransform = () => {
      const zoom = fabricCanvas.getZoom();
      const vpt = fabricCanvas.viewportTransform;
      
      if (vpt) {
        dispatch(setCanvasZoom(zoom));
        dispatch(setCanvasViewport({
          x: vpt[4],
          y: vpt[5]
        }));
      }
    };

    // Add event listeners with correct v6 event names
    fabricCanvas.on('object:modified', handleObjectModified);
    fabricCanvas.on('object:moving', handleObjectModified);
    fabricCanvas.on('object:scaling', handleObjectModified);
    fabricCanvas.on('object:rotating', handleObjectModified);
    fabricCanvas.on('selection:created', handleSelectionCreated);
    fabricCanvas.on('selection:updated', handleSelectionUpdated);
    fabricCanvas.on('selection:cleared', handleSelectionCleared);
    // Fixed: Use correct event name for canvas transform
    fabricCanvas.on('after:render', handleCanvasTransform);

    return () => {
      fabricCanvas.off('object:modified', handleObjectModified);
      fabricCanvas.off('object:moving', handleObjectModified);
      fabricCanvas.off('object:scaling', handleObjectModified);
      fabricCanvas.off('object:rotating', handleObjectModified);
      fabricCanvas.off('selection:created', handleSelectionCreated);
      fabricCanvas.off('selection:updated', handleSelectionUpdated);
      fabricCanvas.off('selection:cleared', handleSelectionCleared);
      fabricCanvas.off('after:render', handleCanvasTransform);
    };
  }, [fabricCanvas, dispatch]);

  // Canvas manipulation methods
  const addTextBox = useCallback((position?: Point) => {
    if (!fabricCanvas) return;

    const id = nanoid();
    const textbox = new Textbox('Enter text here', {
      left: position?.x || 50,
      top: position?.y || 50,
      width: 200,
      fontFamily: 'Arial',
      fontSize: 16,
      fill: '#000000',
      splitByGrapheme: false,
    });

    // Add custom id property
    textbox.id = id;

    fabricCanvas.add(textbox);
    fabricCanvas.setActiveObject(textbox);
    
    setTimeout(() => {
      if (textbox.enterEditing) {
        textbox.enterEditing();
        textbox.selectAll();
      } else {
        // Alternative approach - trigger double click event properly
        const pointer = fabricCanvas.getPointer({ clientX: 0, clientY: 0 } as any);
        textbox.fire('mousedblclick', {
          pointer,
          absolutePointer: pointer,
          scenePoint: pointer,
          viewportPoint: pointer,
          e: new MouseEvent('dblclick', { bubbles: true })
        });
      }
      fabricCanvas.renderAll();
    }, 50);

    // Dispatch to Redux
    dispatch(addObject({
      type: 'text',
      x: textbox.left || 0,
      y: textbox.top || 0,
      width: textbox.width || 200,
      height: textbox.height || 40,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: fabricCanvas.getObjects().length,
      properties: {
        content: 'Enter text here',
        editable: true
      },
      styling: {
        fontSize: 16,
        fontFamily: 'Arial',
        color: '#000000',
        textAlign: 'left'
      }
    }));
  }, [fabricCanvas, dispatch]);

  const addRectangle = useCallback((position?: Point) => {
    if (!fabricCanvas) return;

    const id = nanoid();
    const rect = new Rect({
      left: position?.x || 50,
      top: position?.y || 50,
      width: 100,
      height: 100,
      fill: '#3498db'
    });

    // Add custom id property
    rect.id = id;

    fabricCanvas.add(rect);
    fabricCanvas.setActiveObject(rect);

    // Dispatch to Redux
    dispatch(addObject({
      type: 'shape',
      x: rect.left || 0,
      y: rect.top || 0,
      width: rect.width || 100,
      height: rect.height || 100,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: fabricCanvas.getObjects().length,
      properties: {
        shapeType: 'rectangle'
      },
      styling: {
        backgroundColor: '#3498db',
        borderColor: '#2980b9',
        borderWidth: 1
      }
    }));
  }, [fabricCanvas, dispatch]);

  const addCircle = useCallback((position?: Point) => {
    if (!fabricCanvas) return;

    const id = nanoid();
    const circle = new Circle({
      left: position?.x || 50,
      top: position?.y || 50,
      radius: 50,
      fill: '#e74c3c'
    });

    // Add custom id property
    circle.id = id;

    fabricCanvas.add(circle);
    fabricCanvas.setActiveObject(circle);

    // Dispatch to Redux
    dispatch(addObject({
      type: 'shape',
      x: circle.left || 0,
      y: circle.top || 0,
      width: (circle.radius || 50) * 2,
      height: (circle.radius || 50) * 2,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: fabricCanvas.getObjects().length,
      properties: {
        shapeType: 'circle'
      },
      styling: {
        backgroundColor: '#e74c3c',
        borderColor: '#c0392b',
        borderWidth: 1
      }
    }));
  }, [fabricCanvas, dispatch]);

  const deleteSelected = useCallback(() => {
    if (!fabricCanvas) return;

    const activeObjects = fabricCanvas.getActiveObjects();
    const objectIds = activeObjects.map(obj => obj.id).filter(Boolean) as string[];
    
    if (objectIds.length > 0) {
      activeObjects.forEach(obj => fabricCanvas.remove(obj));
      dispatch(deleteObjects(objectIds));
    }
  }, [fabricCanvas, dispatch]);

  const duplicateSelected = useCallback(() => {
    if (!fabricCanvas) return;

    const activeObjects = fabricCanvas.getActiveObjects();
    
    activeObjects.forEach(async (obj) => {
      try {
        // Fixed: Use Promise-based clone in v6
        const cloned = await obj.clone();
        
        // Add custom id and offset position
        cloned.id = nanoid();
        cloned.set({
          left: (obj.left || 0) + 10,
          top: (obj.top || 0) + 10
        });
        
        fabricCanvas.add(cloned);
        fabricCanvas.requestRenderAll();
        
        // Create corresponding Redux object
        const newObject: Omit<CanvasObjectType, 'id'> = {
          type: obj instanceof FabricText ? 'text' : 'shape',
          x: cloned.left || 0,
          y: cloned.top || 0,
          width: cloned.width || 0,
          height: cloned.height || 0,
          rotation: cloned.angle || 0,
          opacity: cloned.opacity || 1,
          visible: true,
          locked: false,
          layerId: 'content',
          zIndex: fabricCanvas.getObjects().length,
          properties: obj instanceof FabricText 
            ? { content: obj.text || '', editable: true }
            : { shapeType: obj instanceof Circle ? 'circle' : 'rectangle' },
          styling: obj instanceof FabricText 
            ? {
                fontSize: obj.fontSize || 16,
                fontFamily: obj.fontFamily || 'Arial',
                color: obj.fill as string || '#000000',
                textAlign: 'left'
              }
            : {
                backgroundColor: obj.fill as string || '#000000',
                borderColor: obj.stroke as string || '#000000',
                borderWidth: obj.strokeWidth || 0
              }
        };
        
        dispatch(addObject(newObject));
      } catch (error) {
        console.error('Failed to duplicate object:', error);
      }
    });

    // Clear selection after duplication
    fabricCanvas.discardActiveObject();
    fabricCanvas.requestRenderAll();
  }, [fabricCanvas, dispatch]);

  const zoomIn = useCallback(() => {
    if (!fabricCanvas) return;
    
    const zoom = fabricCanvas.getZoom();
    const newZoom = Math.min(zoom * 1.1, 5);
    fabricCanvas.setZoom(newZoom);
    dispatch(setCanvasZoom(newZoom));
  }, [fabricCanvas, dispatch]);

  const zoomOut = useCallback(() => {
    if (!fabricCanvas) return;
    
    const zoom = fabricCanvas.getZoom();
    const newZoom = Math.max(zoom * 0.9, 0.1);
    fabricCanvas.setZoom(newZoom);
    dispatch(setCanvasZoom(newZoom));
  }, [fabricCanvas, dispatch]);

  const zoomToFit = useCallback(() => {
    if (!fabricCanvas) return;

    const objects = fabricCanvas.getObjects();
    if (objects.length === 0) return;

    // Reset zoom and pan first
    fabricCanvas.setZoom(1);
    fabricCanvas.absolutePan(new Point(0, 0));

    // Calculate bounding box of all objects
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    
    objects.forEach(obj => {
      const bound = obj.getBoundingRect();
      minX = Math.min(minX, bound.left);
      minY = Math.min(minY, bound.top);
      maxX = Math.max(maxX, bound.left + bound.width);
      maxY = Math.max(maxY, bound.top + bound.height);
    });

    const boundingWidth = maxX - minX;
    const boundingHeight = maxY - minY;
    const canvasWidth = fabricCanvas.getWidth();
    const canvasHeight = fabricCanvas.getHeight();
    
    // Calculate zoom to fit with padding
    const zoomX = (canvasWidth * 0.8) / boundingWidth;
    const zoomY = (canvasHeight * 0.8) / boundingHeight;
    const zoom = Math.min(zoomX, zoomY);
    
    // Calculate center point
    const centerX = minX + boundingWidth / 2;
    const centerY = minY + boundingHeight / 2;
    
    // Apply zoom and center
    fabricCanvas.zoomToPoint(new Point(centerX, centerY), zoom);
    
    // Center the viewport
    const vpt = fabricCanvas.viewportTransform;
    if (vpt) {
      vpt[4] = canvasWidth / 2 - centerX * zoom;
      vpt[5] = canvasHeight / 2 - centerY * zoom;
      fabricCanvas.setViewportTransform(vpt);
    }
    
    dispatch(setCanvasZoom(zoom));
    dispatch(setCanvasViewport({ 
      x: canvasWidth / 2 - centerX * zoom, 
      y: canvasHeight / 2 - centerY * zoom 
    }));
  }, [fabricCanvas, dispatch]);

  const centerCanvas = useCallback(() => {
    if (!fabricCanvas) return;

    fabricCanvas.absolutePan(new Point(0, 0));
    fabricCanvas.setZoom(1);
    
    dispatch(setCanvasZoom(1));
    dispatch(setCanvasViewport({ x: 0, y: 0 }));
  }, [fabricCanvas, dispatch]);

  return {
    canvasRef,
    fabricCanvas,
    addTextBox,
    addRectangle,
    addCircle,
    deleteSelected,
    duplicateSelected,
    zoomIn,
    zoomOut,
    zoomToFit,
    centerCanvas
  };
};