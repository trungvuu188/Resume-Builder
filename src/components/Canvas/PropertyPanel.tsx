import { useAppSelector, useAppDispatch } from '@store/hooks';
import { updateObject } from '@store/slices/canvasSlice';
import { CanvasObject, TextElement } from '@/types';
import { ColorPicker } from '@components/UI/ColorPicker';
import { Button } from '@components/UI/Button';
import * as clsx from 'clsx';
import './PropertyPanel.scss';

export const PropertyPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const { propertyPanelVisible } = useAppSelector(state => state.ui);
  const { selectedIds, byId } = useAppSelector(state => state.canvas.objects);

  const selectedObjects = selectedIds.map(id => byId[id]).filter(Boolean);
  const primarySelection = selectedObjects[0];

  const handlePropertyChange = (property: string, value: any) => {
    selectedIds.forEach(id => {
      dispatch(updateObject({
        id,
        updates: {
          [property]: value
        }
      }));
    });
  };

  const handleStyleChange = (styleProperty: string, value: any) => {
    selectedIds.forEach(id => {
      const object = byId[id];
      dispatch(updateObject({
        id,
        updates: {
          styling: {
            ...object.styling,
            [styleProperty]: value
          }
        }
      }));
    });
  };

  if (!propertyPanelVisible) return null;

  return (
    <div className={clsx('property-panel', {
      'property-panel--visible': propertyPanelVisible
    })}>
      <div className="property-panel__header">
        <h3 className="property-panel__title">Properties</h3>
      </div>

      <div className="property-panel__content">
        {selectedObjects.length === 0 ? (
          <div className="property-panel__empty">
            <p>Select an object to edit its properties</p>
          </div>
        ) : (
          <>
            {/* Common Properties */}
            <div className="property-panel__section">
              <h4 className="property-panel__section-title">Position & Size</h4>
              
              <div className="property-panel__row">
                <div className="property-panel__field">
                  <label className="property-panel__label">X</label>
                  <input
                    type="number"
                    className="input property-panel__input"
                    value={Math.round(primarySelection.x)}
                    onChange={(e) => handlePropertyChange('x', parseFloat(e.target.value) || 0)}
                  />
                </div>
                
                <div className="property-panel__field">
                  <label className="property-panel__label">Y</label>
                  <input
                    type="number"
                    className="input property-panel__input"
                    value={Math.round(primarySelection.y)}
                    onChange={(e) => handlePropertyChange('y', parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="property-panel__row">
                <div className="property-panel__field">
                  <label className="property-panel__label">Width</label>
                  <input
                    type="number"
                    className="input property-panel__input"
                    value={Math.round(primarySelection.width)}
                    onChange={(e) => handlePropertyChange('width', parseFloat(e.target.value) || 0)}
                  />
                </div>
                
                <div className="property-panel__field">
                  <label className="property-panel__label">Height</label>
                  <input
                    type="number"
                    className="input property-panel__input"
                    value={Math.round(primarySelection.height)}
                    onChange={(e) => handlePropertyChange('height', parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="property-panel__row">
                <div className="property-panel__field">
                  <label className="property-panel__label">Rotation</label>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    value={primarySelection.rotation}
                    onChange={(e) => handlePropertyChange('rotation', parseFloat(e.target.value))}
                    className="property-panel__slider"
                  />
                  <span className="property-panel__value">{Math.round(primarySelection.rotation)}°</span>
                </div>
              </div>

              <div className="property-panel__row">
                <div className="property-panel__field">
                  <label className="property-panel__label">Opacity</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={primarySelection.opacity}
                    onChange={(e) => handlePropertyChange('opacity', parseFloat(e.target.value))}
                    className="property-panel__slider"
                  />
                  <span className="property-panel__value">{Math.round(primarySelection.opacity * 100)}%</span>
                </div>
              </div>
            </div>

            {/* Text Properties */}
            {primarySelection.type === 'text' && (
              <TextProperties
                textObject={primarySelection as TextElement}
                onStyleChange={handleStyleChange}
              />
            )}

            {/* Actions */}
            <div className="property-panel__section">
              <h4 className="property-panel__section-title">Actions</h4>
              
              <div className="property-panel__actions">
                <Button variant="ghost" size="sm" fullWidth>
                  Duplicate
                </Button>
                <Button variant="ghost" size="sm" fullWidth>
                  Delete
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const TextProperties: React.FC<{
  textObject: TextElement;
  onStyleChange: (property: string, value: any) => void;
}> = ({ textObject, onStyleChange }) => {
  return (
    <div className="property-panel__section">
      <h4 className="property-panel__section-title">Text</h4>
      
      <div className="property-panel__field">
        <label className="property-panel__label">Font Family</label>
        <select
          className="input property-panel__select"
          value={textObject.styling.fontFamily || 'Arial'}
          onChange={(e) => onStyleChange('fontFamily', e.target.value)}
        >
          <option value="Arial">Arial</option>
          <option value="Helvetica">Helvetica</option>
          <option value="Times New Roman">Times New Roman</option>
          <option value="Georgia">Georgia</option>
          <option value="Verdana">Verdana</option>
        </select>
      </div>

      <div className="property-panel__row">
        <div className="property-panel__field">
          <label className="property-panel__label">Size</label>
          <input
            type="number"
            className="input property-panel__input"
            value={textObject.styling.fontSize || 16}
            onChange={(e) => onStyleChange('fontSize', parseFloat(e.target.value) || 16)}
            min="8"
            max="72"
          />
        </div>
        
        <div className="property-panel__field">
          <label className="property-panel__label">Weight</label>
          <select
            className="input property-panel__select"
            value={textObject.styling.fontWeight || 'normal'}
            onChange={(e) => onStyleChange('fontWeight', e.target.value)}
          >
            <option value="normal">Normal</option>
            <option value="bold">Bold</option>
            <option value="lighter">Light</option>
          </select>
        </div>
      </div>

      <div className="property-panel__field">
        <label className="property-panel__label">Color</label>
        <ColorPicker
          color={textObject.styling.color || '#000000'}
          onChange={(color) => onStyleChange('color', color)}
        />
      </div>

      <div className="property-panel__field">
        <label className="property-panel__label">Alignment</label>
        <div className="property-panel__button-group">
          {['left', 'center', 'right'].map(align => (
            <button
              key={align}
              className={clsx('property-panel__button', {
                'property-panel__button--active': textObject.styling.textAlign === align
              })}
              onClick={() => onStyleChange('textAlign', align)}
            >
              {align}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};