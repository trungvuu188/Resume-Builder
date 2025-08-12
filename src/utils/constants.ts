export const CANVAS_CONFIG = {
    DEFAULT_WIDTH: 794, // A4 width in pixels at 96 DPI
    DEFAULT_HEIGHT: 1123, // A4 height in pixels at 96 DPI
    MIN_ZOOM: 0.1,
    MAX_ZOOM: 5.0,
    ZOOM_STEP: 0.1,
    GRID_SIZE: 10
} as const;

export const ELEMENT_DEFAULTS = {
    TEXT: {
        fontSize: 14,
        fontFamily: 'Arial',
        color: '#000000',
        width: 200,
        height: 40
    },
    SHAPE: {
        fill: '#3498db',
        stroke: '#2980b9',
        strokeWidth: 1,
        width: 100,
        height: 100
    },
    IMAGE: {
        width: 150,
        height: 150
    }
} as const;

export const TEMPLATE_CATEGORIES = [
    'professional',
    'creative',
    'academic',
    'modern',
    'minimal'
] as const;

export const INDUSTRIES = [
    'Technology',
    'Healthcare',
    'Finance',
    'Education',
    'Marketing',
    'Design',
    'Engineering',
    'Sales',
    'Other'
] as const;

export const FONT_FAMILIES = [
    'Arial',
    'Helvetica',
    'Times New Roman',
    'Georgia',
    'Verdana',
    'Tahoma',
    'Trebuchet MS',
    'Impact',
    'Comic Sans MS'
] as const;

export const EXPORT_FORMATS = {
    PDF: 'pdf',
    PNG: 'png',
    JPEG: 'jpeg',
    SVG: 'svg'
} as const;

export const KEYBOARD_SHORTCUTS = {
    COPY: 'ctrl+c',
    PASTE: 'ctrl+v',
    CUT: 'ctrl+x',
    UNDO: 'ctrl+z',
    REDO: 'ctrl+y',
    DELETE: 'delete',
    SELECT_ALL: 'ctrl+a',
    ZOOM_IN: 'ctrl+=',
    ZOOM_OUT: 'ctrl+-',
    SAVE: 'ctrl+s'
} as const;