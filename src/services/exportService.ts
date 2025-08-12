import jsPDF from 'jspdf';
import { Canvas, FabricObject, Line, Rect } from 'fabric';
import { saveAs } from 'file-saver';

export interface ExportOptions {
  format: 'pdf' | 'png' | 'jpeg' | 'svg';
  quality?: number;
  dpi?: number;
  paperSize?: 'A4' | 'Letter' | 'Legal';
  orientation?: 'portrait' | 'landscape';
  includeBleed?: boolean;
  fileName?: string;
}

export class ExportService {
  static async exportCanvas(
    fabricCanvas: Canvas,
    options: ExportOptions
  ): Promise<void> {
    const {
      format,
      quality = 1.0,
      dpi = 300,
      paperSize = 'A4',
      orientation = 'portrait',
      includeBleed = false,
      fileName = `cv-${Date.now()}`
    } = options;

    switch (format) {
      case 'pdf':
        await this.exportToPDF(fabricCanvas, {
          quality,
          dpi,
          paperSize,
          orientation,
          includeBleed,
          fileName
        });
        break;

      case 'png':
        await this.exportToImage(fabricCanvas, 'png', quality, dpi, fileName);
        break;

      case 'jpeg':
        await this.exportToImage(fabricCanvas, 'jpeg', quality, dpi, fileName);
        break;

      case 'svg':
        await this.exportToSVG(fabricCanvas, fileName);
        break;

      default:
        throw new Error(`Unsupported export format: ${format}`);
    }
  }

  private static async exportToPDF(
    fabricCanvas: Canvas,
    options: {
      quality: number;
      dpi: number;
      paperSize: string;
      orientation: string;
      includeBleed: boolean;
      fileName: string;
    }
  ): Promise<void> {
    const { quality, dpi, paperSize, orientation, includeBleed, fileName } = options;

    // Calculate scaling factor for high DPI
    const scaleFactor = dpi / 96; // 96 DPI is default canvas resolution

    // Create high-resolution data URL
    const dataURL = fabricCanvas.toDataURL({
      format: 'png',
      quality: quality,
      multiplier: scaleFactor,
      enableRetinaScaling: false
    });

    // Get paper dimensions in mm
    const paperDimensions = this.getPaperDimensions(paperSize, orientation);
    
    // Create PDF
    const pdf = new jsPDF({
      orientation: orientation as 'portrait' | 'landscape',
      unit: 'mm',
      format: paperSize.toLowerCase() as 'a4' | 'letter' | 'legal'
    });

    // Calculate image dimensions to fit paper
    const imgWidth = paperDimensions.width;
    const imgHeight = paperDimensions.height;

    // Add bleed if required
    if (includeBleed) {
      const bleed = 3; // 3mm bleed
      pdf.addImage(
        dataURL,
        'PNG',
        -bleed,
        -bleed,
        imgWidth + 2 * bleed,
        imgHeight + 2 * bleed
      );
    } else {
      pdf.addImage(dataURL, 'PNG', 0, 0, imgWidth, imgHeight);
    }

    // Add metadata
    pdf.setProperties({
      title: fileName,
      creator: 'CV Builder',
      producer: 'CV Builder Export Service'
    });

    // Save PDF
    pdf.save(`${fileName}.pdf`);
  }

  private static async exportToImage(
    fabricCanvas: Canvas,
    format: 'png' | 'jpeg',
    quality: number,
    dpi: number,
    fileName: string
  ): Promise<void> {
    const scaleFactor = dpi / 96;

    const dataURL = fabricCanvas.toDataURL({
      format: format,
      quality: quality,
      multiplier: scaleFactor,
      enableRetinaScaling: false
    });

    // Convert data URL to blob and download
    const response = await fetch(dataURL);
    const blob = await response.blob();
    
    saveAs(blob, `${fileName}.${format}`);
  }

  private static async exportToSVG(
    fabricCanvas: Canvas,
    fileName: string
  ): Promise<void> {
    const svgString = fabricCanvas.toSVG({
      suppressPreamble: false,
      width: fabricCanvas.width + '',
      height: fabricCanvas.height + '',
      viewBox: {
        x: 0,
        y: 0,
        width: fabricCanvas.width!,
        height: fabricCanvas.height!
      }
    });

    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    saveAs(blob, `${fileName}.svg`);
  }

  private static getPaperDimensions(paperSize: string, orientation: string) {
    const dimensions = {
      A4: { width: 210, height: 297 },
      Letter: { width: 216, height: 279 },
      Legal: { width: 216, height: 356 }
    };

    const size = dimensions[paperSize as keyof typeof dimensions] || dimensions.A4;
    
    if (orientation === 'landscape') {
      return { width: size.height, height: size.width };
    }
    
    return size;
  }

  // Batch export for multiple formats
  static async exportMultipleFormats(
    fabricCanvas: Canvas,
    formats: ExportOptions[],
    onProgress?: (completed: number, total: number) => void
  ): Promise<void> {
    for (let i = 0; i < formats.length; i++) {
      await this.exportCanvas(fabricCanvas, formats[i]);
      onProgress?.(i + 1, formats.length);
    }
  }

  // Print-ready export with printer marks
  static async exportPrintReady(
    fabricCanvas: Canvas,
    options: {
      cropMarks?: boolean;
      colorBars?: boolean;
      bleed?: number;
      fileName?: string;
    } = {}
  ): Promise<void> {
    const {
      cropMarks = true,
      colorBars = true,
      bleed = 3,
      fileName = 'cv-print-ready'
    } = options;

    // Create temporary canvas with printer marks
    const printCanvas = new Canvas(null, {
      width: fabricCanvas.width! + (bleed * 2),
      height: fabricCanvas.height! + (bleed * 2)
    });

    // Copy original canvas content with bleed offset
    const originalObjects = fabricCanvas.getObjects();
    for (const obj of originalObjects) {
      const cloned = await this.cloneFabricObject(obj);
      cloned.left = (cloned.left || 0) + bleed;
      cloned.top = (cloned.top || 0) + bleed;
      printCanvas.add(cloned);
    }

    // Add crop marks
    if (cropMarks) {
      this.addCropMarks(printCanvas, bleed);
    }

    // Add color bars
    if (colorBars) {
      this.addColorBars(printCanvas, bleed);
    }

    // Export print-ready PDF
    await this.exportToPDF(printCanvas, {
      quality: 1.0,
      dpi: 300,
      paperSize: 'A4',
      orientation: 'portrait',
      includeBleed: true,
      fileName
    });

    // Cleanup
    printCanvas.dispose();
  }

  private static async cloneFabricObject(obj: FabricObject): Promise<FabricObject> {
    return new Promise((resolve) => {
      obj.clone(resolve);
    });
  }

  private static addCropMarks(canvas: Canvas, bleed: number): void {
    const width = canvas.width!;
    const height = canvas.height!;
    const markLength = 10;
    const markOffset = 2;

    // Corner crop marks
    const marks = [
      // Top-left
      { x1: bleed - markOffset - markLength, y1: bleed, x2: bleed - markOffset, y2: bleed },
      { x1: bleed, y1: bleed - markOffset - markLength, x2: bleed, y2: bleed - markOffset },
      
      // Top-right
      { x1: width - bleed + markOffset, y1: bleed, x2: width - bleed + markOffset + markLength, y2: bleed },
      { x1: width - bleed, y1: bleed - markOffset - markLength, x2: width - bleed, y2: bleed - markOffset },
      
      // Bottom-left
      { x1: bleed - markOffset - markLength, y1: height - bleed, x2: bleed - markOffset, y2: height - bleed },
      { x1: bleed, y1: height - bleed + markOffset, x2: bleed, y2: height - bleed + markOffset + markLength },
      
      // Bottom-right
      { x1: width - bleed + markOffset, y1: height - bleed, x2: width - bleed + markOffset + markLength, y2: height - bleed },
      { x1: width - bleed, y1: height - bleed + markOffset, x2: width - bleed, y2: height - bleed + markOffset + markLength }
    ];

    marks.forEach((mark, index) => {
      const line = new Line([mark.x1, mark.y1, mark.x2, mark.y2], {
        stroke: '#000000',
        strokeWidth: 0.5,
        selectable: false,
        evented: false,
        excludeFromExport: false
      });
      canvas.add(line);
    });
  }

  private static addColorBars(canvas: Canvas, bleed: number): void {
    const barHeight = 5;
    const colors = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];
    const barWidth = (canvas.width! - bleed * 2) / colors.length;

    colors.forEach((color, index) => {
      const rect = new Rect({
        left: bleed + (index * barWidth),
        top: bleed - barHeight - 2,
        width: barWidth,
        height: barHeight,
        fill: color,
        selectable: false,
        evented: false,
        excludeFromExport: false
      });
      canvas.add(rect);
    });
  }
}