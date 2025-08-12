import * as fabric from 'fabric';
import { CanvasObject, Point, Size } from '@/types';

export const createCanvasObject = (objectData: CanvasObject): fabric.Object => {
  switch (objectData.type) {
    case 'text':
      return new fabric.Textbox(objectData.properties.content, {
        left: objectData.x,
        top: objectData.y,
        width: objectData.width,
        fontSize: objectData.styling.fontSize,
        fontFamily: objectData.styling.fontFamily,
        fill: objectData.styling.color,
        id: objectData.id
      });

    case 'shape':
      if (objectData.properties.shapeType === 'rectangle') {
        return new fabric.Rect({
          left: objectData.x,
          top: objectData.y,
          width: objectData.width,
          height: objectData.height,
          fill: objectData.styling.backgroundColor,
          id: objectData.id
        });
      } else if (objectData.properties.shapeType === 'circle') {
        return new fabric.Circle({
          left: objectData.x,
          top: objectData.y,
          radius: objectData.width / 2,
          fill: objectData.styling.backgroundColor,
          id: objectData.id
        });
      }
      break;

    default:
      throw new Error(`Unknown object type: ${objectData.type}`);
  }

  throw new Error(`Failed to create canvas object`);
};

export const getCanvasObjectData = (fabricObject: fabric.Object): Partial<CanvasObject> => {
  return {
    id: fabricObject.id,
    x: fabricObject.left || 0,
    y: fabricObject.top || 0,
    width: fabricObject.width || 0,
    height: fabricObject.height || 0,
    rotation: fabricObject.angle || 0,
    opacity: fabricObject.opacity || 1,
    visible: fabricObject.visible !== false,
    locked: !fabricObject.selectable
  };
};

export const snapToGrid = (point: Point, gridSize: number = 10): Point => {
  return {
    x: Math.round(point.x / gridSize) * gridSize,
    y: Math.round(point.y / gridSize) * gridSize
  };
};

export const getObjectBounds = (objects: fabric.Object[]): fabric.Rect => {
  if (objects.length === 0) {
    return new fabric.Rect({ left: 0, top: 0, width: 0, height: 0 });
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  objects.forEach(obj => {
    const bounds = obj.getBoundingRect();
    minX = Math.min(minX, bounds.left);
    minY = Math.min(minY, bounds.top);
    maxX = Math.max(maxX, bounds.left + bounds.width);
    maxY = Math.max(maxY, bounds.top + bounds.height);
  });

  return new fabric.Rect({
    left: minX,
    top: minY,
    width: maxX - minX,
    height: maxY - minY
  });
};

export const centerObjectsOnCanvas = (
  objects: fabric.Object[],
  canvasSize: Size
): fabric.Object[] => {
  if (objects.length === 0) return objects;

  const bounds = getObjectBounds(objects);
  const offsetX = (canvasSize.width - bounds.width!) / 2 - bounds.left!;
  const offsetY = (canvasSize.height - bounds.height!) / 2 - bounds.top!;

  return objects.map(obj => {
    obj.set({
      left: (obj.left || 0) + offsetX,
      top: (obj.top || 0) + offsetY
    });
    return obj;
  });
};

export const alignObjects = (
  objects: fabric.Object[],
  alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom'
): fabric.Object[] => {
  if (objects.length < 2) return objects;

  const bounds = getObjectBounds(objects);

  return objects.map(obj => {
    const objBounds = obj.getBoundingRect();
    
    switch (alignment) {
      case 'left':
        obj.set({ left: bounds.left });
        break;
      case 'center':
        obj.set({ left: bounds.left! + (bounds.width! - objBounds.width) / 2 });
        break;
      case 'right':
        obj.set({ left: bounds.left! + bounds.width! - objBounds.width });
        break;
      case 'top':
        obj.set({ top: bounds.top });
        break;
      case 'middle':
        obj.set({ top: bounds.top! + (bounds.height! - objBounds.height) / 2 });
        break;
      case 'bottom':
        obj.set({ top: bounds.top! + bounds.height! - objBounds.height });
        break;
    }
    
    return obj;
  });
};

export const distributeObjects = (
  objects: fabric.Object[],
  direction: 'horizontal' | 'vertical'
): fabric.Object[] => {
  if (objects.length < 3) return objects;

  const sortedObjects = [...objects].sort((a, b) => {
    if (direction === 'horizontal') {
      return (a.left || 0) - (b.left || 0);
    } else {
      return (a.top || 0) - (b.top || 0);
    }
  });

  const first = sortedObjects[0];
  const last = sortedObjects[sortedObjects.length - 1];
  
  if (direction === 'horizontal') {
    const totalWidth = (last.left || 0) + (last.width || 0) - (first.left || 0);
    const availableSpace = totalWidth - sortedObjects.reduce((sum, obj) => sum + (obj.width || 0), 0);
    const spacing = availableSpace / (sortedObjects.length - 1);
    
    let currentX = first.left || 0;
    sortedObjects.forEach((obj, index) => {
      if (index > 0) {
        currentX += (sortedObjects[index - 1].width || 0) + spacing;
        obj.set({ left: currentX });
      }
    });
  } else {
    const totalHeight = (last.top || 0) + (last.height || 0) - (first.top || 0);
    const availableSpace = totalHeight - sortedObjects.reduce((sum, obj) => sum + (obj.height || 0), 0);
    const spacing = availableSpace / (sortedObjects.length - 1);
    
    let currentY = first.top || 0;
    sortedObjects.forEach((obj, index) => {
      if (index > 0) {
        currentY += (sortedObjects[index - 1].height || 0) + spacing;
        obj.set({ top: currentY });
      }
    });
  }

  return objects;
};