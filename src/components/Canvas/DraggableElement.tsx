import { useDraggable } from '@dnd-kit/core';
import * as clsx from 'clsx';
import './DraggableElement.scss';

interface DraggableElementProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  preview?: React.ReactNode;
}

export const DraggableElement: React.FC<DraggableElementProps> = ({
  id,
  children,
  className,
  preview
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    isDragging,
    transform
  } = useDraggable({
    id,
    data: {
      type: 'element',
      elementType: id
    }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx('draggable-element', className, {
        'draggable-element--dragging': isDragging
      })}
      {...listeners}
      {...attributes}
    >
      {children}
      {isDragging && preview && (
        <div className="draggable-element__preview">
          {preview}
        </div>
      )}
    </div>
  );
};