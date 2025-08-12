import { CanvasObject } from '@/types';

export const defaultTextElement: Omit<CanvasObject, 'id'> = {
  type: 'text',
  x: 50,
  y: 50,
  width: 200,
  height: 40,
  rotation: 0,
  opacity: 1,
  visible: true,
  locked: false,
  layerId: 'content',
  zIndex: 1,
  properties: {
    content: 'Text',
    editable: true
  },
  styling: {
    fontSize: 16,
    fontFamily: 'Arial',
    fontWeight: 'normal',
    color: '#000000',
    textAlign: 'left'
  }
};

export const defaultShapeElement: Omit<CanvasObject, 'id'> = {
  type: 'shape',
  x: 50,
  y: 50,
  width: 100,
  height: 100,
  rotation: 0,
  opacity: 1,
  visible: true,
  locked: false,
  layerId: 'content',
  zIndex: 1,
  properties: {
    shapeType: 'rectangle'
  },
  styling: {
    backgroundColor: '#3498db',
    borderColor: '#2980b9',
    borderWidth: 1
  }
};

export const defaultImageElement: Omit<CanvasObject, 'id'> = {
  type: 'image',
  x: 50,
  y: 50,
  width: 150,
  height: 150,
  rotation: 0,
  opacity: 1,
  visible: true,
  locked: false,
  layerId: 'content',
  zIndex: 1,
  properties: {
    src: '',
    alt: 'Image',
    placeholder: '/images/image-placeholder.png'
  },
  styling: {
    borderColor: '#transparent',
    borderWidth: 0
  }
};

export const elementTemplates = {
  'text-heading': {
    ...defaultTextElement,
    properties: {
      content: 'Heading',
      editable: true
    },
    styling: {
      ...defaultTextElement.styling,
      fontSize: 24,
      fontWeight: 'bold'
    }
  },
  'text-body': {
    ...defaultTextElement,
    height: 80,
    properties: {
      content: 'Body text goes here. You can edit this text by clicking on it.',
      editable: true
    }
  },
  'text-bullet': {
    ...defaultTextElement,
    height: 100,
    properties: {
      content: '• First bullet point\n• Second bullet point\n• Third bullet point',
      editable: true
    }
  },
  'shape-rectangle': {
    ...defaultShapeElement
  },
  'shape-circle': {
    ...defaultShapeElement,
    properties: {
      shapeType: 'circle'
    },
    styling: {
      ...defaultShapeElement.styling,
      backgroundColor: '#e74c3c',
      borderColor: '#c0392b'
    }
  },
  'shape-line': {
    ...defaultShapeElement,
    height: 2,
    width: 200,
    properties: {
      shapeType: 'rectangle'
    },
    styling: {
      ...defaultShapeElement.styling,
      backgroundColor: '#34495e',
      borderWidth: 0
    }
  }
};