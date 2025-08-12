import { useCanvas } from '@hooks/useCanvas';
import { useAppSelector } from '@store/hooks';
import { Button } from '@components/UI/Button';
import './ZoomControls.scss';

export const ZoomControls: React.FC = () => {
  const { zoomIn, zoomOut, zoomToFit, centerCanvas } = useCanvas();
  const zoom = useAppSelector(state => state.canvas.canvas.zoom);

  const zoomPercentage = Math.round(zoom * 100);

  return (
    <div className="zoom-controls">
      <Button
        variant="ghost"
        size="sm"
        onClick={zoomOut}
        title="Zoom Out (Ctrl + -)"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
          <line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
      </Button>

      <span className="zoom-controls__percentage">
        {zoomPercentage}%
      </span>

      <Button
        variant="ghost"
        size="sm"
        onClick={zoomIn}
        title="Zoom In (Ctrl + +)"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
          <line x1="11" y1="8" x2="11" y2="14"/>
          <line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={zoomToFit}
        title="Zoom to Fit"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
        </svg>
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={centerCanvas}
        title="Center Canvas"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3"/>
          <circle cx="12" cy="12" r="10"/>
        </svg>
      </Button>
    </div>
  );
};