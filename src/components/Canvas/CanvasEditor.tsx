import { useCallback, useEffect } from 'react';
import { useCanvas } from '@hooks/useCanvas';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { setActiveTool } from '@store/slices/uiSlice';
import { ZoomControls } from './ZoomControls';
import { ToolPanel } from './ToolPanel';
import { PropertyPanel } from './PropertyPanel';
import { Point } from 'fabric';
import * as clsx from 'clsx';
import './CanvasEditor.scss';

export const CanvasEditor: React.FC = () => {
  const dispatch = useAppDispatch();
  const { activeTool } = useAppSelector(state => state.ui);
  const { canvasRef, fabricCanvas, addTextBox, addRectangle, addCircle } = useCanvas();

  const handleCanvasClick = useCallback((event: React.MouseEvent) => {
    if (!fabricCanvas) return;

    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    const rect = canvasElement.getBoundingClientRect();
    const point = new Point(
      event.clientX - rect.left,
      event.clientY - rect.top
    );

    // Transform point based on zoom and pan
    const pointer = fabricCanvas.restorePointerVpt(point);

    switch (activeTool) {
      case 'text':
        addTextBox(pointer);
        dispatch(setActiveTool('select'));
        break;
      case 'rectangle':
        addRectangle(pointer);
        dispatch(setActiveTool('select'));
        break;
      case 'circle':
        addCircle(pointer);
        dispatch(setActiveTool('select'));
        break;
      default:
        break;
    }
  }, [fabricCanvas, activeTool, addTextBox, addRectangle, addCircle, dispatch]);

  // Set cursor based on active tool
  useEffect(() => {
    if (!fabricCanvas) return;

    const cursorMap = {
      select: 'default',
      text: 'text',
      rectangle: 'crosshair',
      circle: 'crosshair',
      image: 'copy',
      move: 'move'
    };

    fabricCanvas.defaultCursor = cursorMap[activeTool] || 'default';
    fabricCanvas.hoverCursor = cursorMap[activeTool] || 'default';
  }, [fabricCanvas, activeTool]);

  return (
    <div className="canvas-editor">
      <ToolPanel />
      
      <div className="canvas-editor__workspace">
        <div className="canvas-editor__toolbar">
          <ZoomControls />
        </div>
        
        <div className="canvas-editor__canvas-container">
          <div 
            className={clsx('canvas-editor__canvas-wrapper', {
              [`canvas-editor__canvas-wrapper--${activeTool}`]: activeTool !== 'select'
            })}
            onClick={handleCanvasClick}
          >
            <canvas
              ref={canvasRef}
              className="canvas-editor__canvas"
            />
          </div>
        </div>
      </div>
      
      <PropertyPanel />
    </div>
  );
};