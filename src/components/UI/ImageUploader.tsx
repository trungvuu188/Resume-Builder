import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from './Button';
import * as clsx from 'clsx';
import './ImageUploader.scss';

interface ImageUploaderProps {
  onImageUpload: (file: File, dataUrl: string) => void;
  accept?: string[];
  maxSize?: number;
  className?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageUpload,
  accept = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  maxSize = 5 * 1024 * 1024, // 5MB
  className
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      // Validate file size
      if (file.size > maxSize) {
        throw new Error(`File size must be less than ${maxSize / 1024 / 1024}MB`);
      }

      // Convert to data URL
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        onImageUpload(file, dataUrl);
        setUploading(false);
      };
      reader.onerror = () => {
        setError('Failed to read file');
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      setUploading(false);
    }
  }, [onImageUpload, maxSize]);

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: accept.reduce((acc, type) => ({ ...acc, [type]: [] }), {}),
    maxSize,
    multiple: false
  });

  return (
    <div className={clsx('image-uploader', className)}>
      <div
        {...getRootProps()}
        className={clsx('image-uploader__dropzone', {
          'image-uploader__dropzone--active': isDragActive,
          'image-uploader__dropzone--uploading': uploading
        })}
      >
        <input {...getInputProps()} />
        
        <div className="image-uploader__content">
          {uploading ? (
            <div className="image-uploader__uploading">
              <div className="image-uploader__spinner"></div>
              <p>Uploading...</p>
            </div>
          ) : (
            <>
              <div className="image-uploader__icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21,15 16,10 5,21"/>
                </svg>
              </div>
              
              <div className="image-uploader__text">
                {isDragActive ? (
                  <p>Drop the image here</p>
                ) : (
                  <>
                    <p>Drag & drop an image, or click to select</p>
                    <p className="image-uploader__formats">
                      Supports: JPG, PNG, GIF, WebP (max {maxSize / 1024 / 1024}MB)
                    </p>
                  </>
                )}
              </div>
              
              <Button variant="primary" size="sm">
                Choose Image
              </Button>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="image-uploader__error">
          {error}
        </div>
      )}

      {fileRejections.length > 0 && (
        <div className="image-uploader__error">
          {fileRejections[0].errors[0].message}
        </div>
      )}
    </div>
  );
};