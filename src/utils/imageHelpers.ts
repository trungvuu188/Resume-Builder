import * as fabric from 'fabric';

export const loadImageFromFile = (file: File): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };
    
    img.src = url;
  });
};

export const loadImageFromUrl = (url: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image from URL'));
    
    img.src = url;
  });
};

export const resizeImage = (
  img: HTMLImageElement, 
  maxWidth: number, 
  maxHeight: number
): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  
  // Calculate new dimensions
  const ratio = Math.min(maxWidth / img.width, maxHeight / img.height);
  const newWidth = img.width * ratio;
  const newHeight = img.height * ratio;
  
  canvas.width = newWidth;
  canvas.height = newHeight;
  
  // Draw resized image
  ctx.drawImage(img, 0, 0, newWidth, newHeight);
  
  return canvas;
};

export const addImageToCanvas = async (
  canvas: fabric.Canvas,
  imageFile: File,
  position?: { x: number; y: number }
): Promise<fabric.Image> => {
  const img = await loadImageFromFile(imageFile);
  
  // Resize if too large
  let finalImg = img;
  if (img.width > 800 || img.height > 600) {
    const resizedCanvas = resizeImage(img, 800, 600);
    finalImg = new Image();
    finalImg.src = resizedCanvas.toDataURL();
    await new Promise(resolve => finalImg.onload = resolve);
  }
  
  const fabricImage = new fabric.Image(finalImg, {
    left: position?.x || 50,
    top: position?.y || 50,
    selectable: true,
    hasControls: true,
    hasBorders: true
  });
  
  canvas.add(fabricImage);
  canvas.setActiveObject(fabricImage);
  canvas.requestRenderAll();
  
  return fabricImage;
};

export const compressImage = (
  file: File, 
  quality: number = 0.8,
  maxWidth: number = 1920,
  maxHeight: number = 1080
): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const img = new Image();
    
    img.onload = () => {
      // Calculate dimensions
      const ratio = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;
      
      // Draw and compress
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to compress image'));
          }
        },
        'image/jpeg',
        quality
      );
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
};