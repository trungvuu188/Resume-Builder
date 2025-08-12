import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Button } from './Button';
import { Modal } from './Modal';
import * as clsx from 'clsx';
import './ColorPicker.scss';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  presetColors?: string[];
  className?: string;
}

const DEFAULT_PRESET_COLORS = [
  '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff',
  '#ffff00', '#ff00ff', '#00ffff', '#808080', '#800000',
  '#008000', '#000080', '#808000', '#800080', '#008080',
  '#c0c0c0', '#ff8080', '#80ff80', '#8080ff', '#ffff80'
];

export const ColorPicker: React.FC<ColorPickerProps> = ({
  color,
  onChange,
  presetColors = DEFAULT_PRESET_COLORS,
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempColor, setTempColor] = useState(color);

  const handleApply = () => {
    onChange(tempColor);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempColor(color);
    setIsOpen(false);
  };

  const handlePresetClick = (presetColor: string) => {
    setTempColor(presetColor);
    onChange(presetColor);
    setIsOpen(false);
  };

  return (
    <div className={clsx('color-picker', className)}>
      <button
        className="color-picker__trigger"
        onClick={() => setIsOpen(true)}
        style={{ backgroundColor: color }}
        title={`Current color: ${color}`}
      >
        <span className="color-picker__trigger-text">
          {color.toUpperCase()}
        </span>
      </button>

      <Modal
        isOpen={isOpen}
        onClose={handleCancel}
        title="Choose Color"
        size="sm"
      >
        <div className="color-picker__modal">
          <div className="color-picker__main">
            <HexColorPicker
              color={tempColor}
              onChange={setTempColor}
            />
          </div>

          <div className="color-picker__input">
            <label className="color-picker__input-label">Hex Color:</label>
            <input
              type="text"
              className="input color-picker__input-field"
              value={tempColor}
              onChange={(e) => setTempColor(e.target.value)}
              placeholder="#000000"
            />
          </div>

          <div className="color-picker__presets">
            <h4 className="color-picker__presets-title">Preset Colors</h4>
            <div className="color-picker__presets-grid">
              {presetColors.map((presetColor) => (
                <button
                  key={presetColor}
                  className="color-picker__preset"
                  style={{ backgroundColor: presetColor }}
                  onClick={() => handlePresetClick(presetColor)}
                  title={presetColor}
                />
              ))}
            </div>
          </div>

          <div className="color-picker__actions">
            <Button variant="ghost" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleApply}>
              Apply
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};