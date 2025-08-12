import { useDroppable } from '@dnd-kit/core';
import { useCanvas } from '@hooks/useCanvas';
import * as clsx from 'clsx';

export const DroppableCanvas: React.FC = () => {
  const { canvasRef } = useCanvas();
  const { isOver, setNodeRef } = useDroppable({
    id: 'canvas-drop-zone'
  });

  return (
    <div
      ref={setNodeRef}
      className={clsx('droppable-canvas', {
        'droppable-canvas--over': isOver
      })}
    >
      <canvas ref={canvasRef} className="canvas-editor__canvas" />
      {isOver && (
        <div className="droppable-canvas__overlay">
          <span>Drop here to add element</span>
        </div>
      )}
    </div>
  );
};