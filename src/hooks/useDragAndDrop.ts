import { useCallback } from 'react';
import { DragEndEvent, DragStartEvent, UniqueIdentifier } from '@dnd-kit/core';
import { useAppDispatch } from '@store/hooks';
import { addObject } from '@store/slices/canvasSlice';
import { setActiveTool } from '@store/slices/uiSlice';
import { CanvasObject, Point } from '@/types';
import { nanoid } from 'nanoid';

export const useDragAndDrop = () => {
  const dispatch = useAppDispatch();

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event;
    // Store drag start info if needed
    console.log('Drag started:', active.id);
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    // Handle drop on canvas
    if (over.id === 'canvas-drop-zone') {
      const elementType = active.id as string;
      const dropPosition = event.delta as Point;

      // Create new object based on element type
      let newObject: Partial<CanvasObject>;

      switch (elementType) {
        case 'text-heading':
          newObject = {
            type: 'text',
            x: dropPosition.x,
            y: dropPosition.y,
            width: 300,
            height: 40,
            rotation: 0,
            opacity: 1,
            visible: true,
            locked: false,
            layerId: 'content',
            zIndex: 1,
            properties: {
              content: 'Heading Text',
              editable: true
            },
            styling: {
              fontSize: 24,
              fontFamily: 'Arial',
              fontWeight: 'bold',
              color: '#000000',
              textAlign: 'left'
            }
          };
          break;

        case 'text-body':
          newObject = {
            type: 'text',
            x: dropPosition.x,
            y: dropPosition.y,
            width: 300,
            height: 80,
            rotation: 0,
            opacity: 1,
            visible: true,
            locked: false,
            layerId: 'content',
            zIndex: 1,
            properties: {
              content: 'Body text goes here. You can edit this text by double-clicking.',
              editable: true
            },
            styling: {
              fontSize: 14,
              fontFamily: 'Arial',
              fontWeight: 'normal',
              color: '#000000',
              textAlign: 'left'
            }
          };
          break;

        case 'shape-rectangle':
          newObject = {
            type: 'shape',
            x: dropPosition.x,
            y: dropPosition.y,
            width: 100,
            height: 100,
            rotation: 0,
            opacity: 1,
            visible: true,
            locked: false,
            layerId: 'content',
            zIndex: 1,
            properties: {
              shapeType: 'rectangle'
            },
            styling: {
              backgroundColor: '#3498db',
              borderColor: '#2980b9',
              borderWidth: 1
            }
          };
          break;

        case 'shape-circle':
          newObject = {
            type: 'shape',
            x: dropPosition.x,
            y: dropPosition.y,
            width: 100,
            height: 100,
            rotation: 0,
            opacity: 1,
            visible: true,
            locked: false,
            layerId: 'content',
            zIndex: 1,
            properties: {
              shapeType: 'circle'
            },
            styling: {
              backgroundColor: '#e74c3c',
              borderColor: '#c0392b',
              borderWidth: 1
            }
          };
          break;

        default:
          return;
      }

      dispatch(addObject(newObject as Omit<CanvasObject, 'id'>));
      dispatch(setActiveTool('select'));
    }
  }, [dispatch]);

  return {
    handleDragStart,
    handleDragEnd
  };
};