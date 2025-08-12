import { useState, useCallback } from 'react';
import { useAppSelector } from '@store/hooks';
import { useCanvas } from '@hooks/useCanvas';
import { Modal } from '@components/UI/Modal';
import { Button } from '@components/UI/Button';
import { Loading } from '@components/UI/Loading';
import { ExportService, ExportOptions } from '@/services/exportService';
import * as clsx from 'clsx';
import './ExportModal.scss';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const { fabricCanvas } = useCanvas();
  const selectedTemplate = useAppSelector(state => state.templates.selectedTemplate);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [selectedFormats, setSelectedFormats] = useState<string[]>(['pdf']);
  const [exportOptions, setExportOptions] = useState({
    quality: 1.0,
    dpi: 300,
    paperSize: 'A4',
    orientation: 'portrait',
    includeBleed: false
  });

  const handleFormatToggle = (format: string) => {
    setSelectedFormats(prev => 
      prev.includes(format) 
        ? prev.filter(f => f !== format)
        : [...prev, format]
    );
  };

  const handleExport = useCallback(async () => {
    if (!fabricCanvas || selectedFormats.length === 0) return;

    setExporting(true);
    setExportProgress(0);

    try {
      const exportPromises = selectedFormats.map((format, index) => {
        const options: ExportOptions = {
          format: format as any,
          ...exportOptions,
          fileName: `${selectedTemplate?.name || 'cv'}-${format}`
        };
        
        return ExportService.exportCanvas(fabricCanvas, options).then(() => {
          setExportProgress(((index + 1) / selectedFormats.length) * 100);
          return format;
        });
      });

      await Promise.all(exportPromises);
      
      // Success feedback
      setTimeout(() => {
        setExporting(false);
        setExportProgress(0);
        onClose();
      }, 1000);

    } catch (error) {
      console.error('Export failed:', error);
      setExporting(false);
      setExportProgress(0);
      // TODO: Show error message
    }
  }, [fabricCanvas, selectedFormats, exportOptions, selectedTemplate, onClose]);

  const exportFormats = [
    {
      id: 'pdf',
      name: 'PDF',
      description: 'Best for printing and sharing',
      icon: '📄'
    },
    {
      id: 'png',
      name: 'PNG',
      description: 'High quality image with transparency',
      icon: '🖼️'
    },
    {
      id: 'jpeg',
      name: 'JPEG',
      description: 'Compressed image format',
      icon: '📷'
    },
    {
      id: 'svg',
      name: 'SVG',
      description: 'Scalable vector graphics',
      icon: '⚡'
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Export CV"
      size="md"
      className="export-modal"
    >
      <div className="export-modal__content">
        {exporting ? (
          <div className="export-modal__exporting">
            <Loading size="lg" message="Exporting your CV..." />
            <div className="export-modal__progress">
              <div 
                className="export-modal__progress-bar"
                style={{ width: `${exportProgress}%` }}
              />
            </div>
            <p className="export-modal__progress-text">
              {Math.round(exportProgress)}% complete
            </p>
          </div>
        ) : (
          <>
            <div className="export-modal__section">
              <h3 className="export-modal__section-title">Select Formats</h3>
              <div className="export-modal__formats">
                {exportFormats.map((format) => (
                  <button
                    key={format.id}
                    className={clsx('export-modal__format', {
                      'export-modal__format--selected': selectedFormats.includes(format.id)
                    })}
                    onClick={() => handleFormatToggle(format.id)}
                  >
                    <span className="export-modal__format-icon">{format.icon}</span>
                    <div className="export-modal__format-info">
                      <h4 className="export-modal__format-name">{format.name}</h4>
                      <p className="export-modal__format-description">{format.description}</p>
                    </div>
                    <div className="export-modal__format-checkbox">
                      <svg 
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        <polyline points="20,6 9,17 4,12"/>
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="export-modal__section">
              <h3 className="export-modal__section-title">Export Settings</h3>
              
              <div className="export-modal__settings">
                <div className="export-modal__setting">
                  <label className="export-modal__setting-label">Quality</label>
                  <select
                    className="input export-modal__setting-select"
                    value={exportOptions.quality}
                    onChange={(e) => setExportOptions(prev => ({
                      ...prev,
                      quality: parseFloat(e.target.value)
                    }))}
                  >
                    <option value="0.8">Good (80%)</option>
                    <option value="0.9">Better (90%)</option>
                    <option value="1.0">Best (100%)</option>
                  </select>
                </div>

                <div className="export-modal__setting">
                  <label className="export-modal__setting-label">DPI</label>
                  <select
                    className="input export-modal__setting-select"
                    value={exportOptions.dpi}
                    onChange={(e) => setExportOptions(prev => ({
                      ...prev,
                      dpi: parseInt(e.target.value)
                    }))}
                  >
                    <option value="150">150 DPI (Web)</option>
                    <option value="300">300 DPI (Print)</option>
                    <option value="600">600 DPI (High Print)</option>
                  </select>
                </div>

                <div className="export-modal__setting">
                  <label className="export-modal__setting-label">Paper Size</label>
                  <select
                    className="input export-modal__setting-select"
                    value={exportOptions.paperSize}
                    onChange={(e) => setExportOptions(prev => ({
                      ...prev,
                      paperSize: e.target.value
                    }))}
                  >
                    <option value="A4">A4</option>
                    <option value="Letter">Letter</option>
                    <option value="Legal">Legal</option>
                  </select>
                </div>
              </div>

              <div className="export-modal__checkboxes">
                <label className="export-modal__checkbox">
                  <input
                    type="checkbox"
                    checked={exportOptions.includeBleed}
                    onChange={(e) => setExportOptions(prev => ({
                      ...prev,
                      includeBleed: e.target.checked
                    }))}
                  />
                  <span className="export-modal__checkbox-text">
                    Include bleed area (for professional printing)
                  </span>
                </label>
              </div>
            </div>

            <div className="export-modal__actions">
              <Button variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                variant="primary" 
                onClick={handleExport}
                disabled={selectedFormats.length === 0}
              >
                Export ({selectedFormats.length} format{selectedFormats.length !== 1 ? 's' : ''})
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};