import { CVTemplate } from '@/types';

export const modernTemplates: CVTemplate[] = [
  {
    id: 'modern-minimal-001',
    name: 'Modern Minimal',
    category: 'modern',
    tags: ['minimal', 'clean', 'simple', 'professional'],
    thumbnail: '/templates/modern-minimal-001-thumb.jpg',
    preview: '/templates/modern-minimal-001-preview.jpg',
    industry: ['Technology', 'Design', 'Marketing'],
    description: 'A clean, minimal design perfect for modern professionals',
    structure: {
      pages: [
        {
          id: 'page-1',
          name: 'Main Page',
          dimensions: { width: 794, height: 1123 }, // A4 in pixels
          margins: { top: 40, right: 40, bottom: 40, left: 40 },
          backgroundColor: '#ffffff',
          sections: [
            {
              id: 'header-section',
              type: 'header',
              name: 'Header',
              required: true,
              layout: {
                type: 'fixed',
                alignment: 'left'
              },
              constraints: {
                minHeight: 120,
                maxHeight: 200,
                allowResize: true,
                allowMove: false,
                allowDelete: false
              },
              elements: [
                {
                  id: 'name-title',
                  type: 'text',
                  x: 60,
                  y: 60,
                  width: 400,
                  height: 50,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: '{{personalInfo.fullName}}',
                    editable: true
                  },
                  styling: {
                    fontSize: 32,
                    fontFamily: 'Arial',
                    fontWeight: 'bold',
                    color: '#2c3e50',
                    textAlign: 'left'
                  }
                },
                {
                  id: 'contact-info',
                  type: 'text',
                  x: 60,
                  y: 120,
                  width: 400,
                  height: 60,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: '{{personalInfo.email}} | {{personalInfo.phone}}\n{{personalInfo.address}}',
                    editable: true
                  },
                  styling: {
                    fontSize: 12,
                    fontFamily: 'Arial',
                    fontWeight: 'normal',
                    color: '#7f8c8d',
                    textAlign: 'left'
                  }
                },
                {
                  id: 'profile-photo',
                  type: 'image',
                  x: 580,
                  y: 60,
                  width: 120,
                  height: 120,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    src: '{{personalInfo.photo}}',
                    placeholder: '/images/placeholder-avatar.jpg',
                    borderRadius: 60
                  },
                  styling: {
                    borderColor: '#bdc3c7',
                    borderWidth: 2
                  }
                }
              ]
            },
            {
              id: 'experience-section',
              type: 'experience',
              name: 'Work Experience',
              required: true,
              layout: {
                type: 'flow',
                alignment: 'left'
              },
              constraints: {
                minHeight: 150,
                allowResize: true,
                allowMove: true,
                allowDelete: false
              },
              elements: [
                {
                  id: 'experience-title',
                  type: 'text',
                  x: 60,
                  y: 220,
                  width: 640,
                  height: 30,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: 'WORK EXPERIENCE',
                    editable: true
                  },
                  styling: {
                    fontSize: 16,
                    fontFamily: 'Arial',
                    fontWeight: 'bold',
                    color: '#2c3e50',
                    textAlign: 'left'
                  }
                },
                {
                  id: 'experience-divider',
                  type: 'shape',
                  x: 60,
                  y: 255,
                  width: 640,
                  height: 2,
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
                    borderWidth: 0
                  }
                }
                // Experience items will be dynamically generated
              ]
            },
            {
              id: 'education-section',
              type: 'education',
              name: 'Education',
              required: true,
              layout: {
                type: 'flow',
                alignment: 'left'
              },
              constraints: {
                minHeight: 100,
                allowResize: true,
                allowMove: true,
                allowDelete: false
              },
              elements: [
                {
                  id: 'education-title',
                  type: 'text',
                  x: 60,
                  y: 450,
                  width: 640,
                  height: 30,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: 'EDUCATION',
                    editable: true
                  },
                  styling: {
                    fontSize: 16,
                    fontFamily: 'Arial',
                    fontWeight: 'bold',
                    color: '#2c3e50',
                    textAlign: 'left'
                  }
                }
              ]
            },
            {
              id: 'skills-section',
              type: 'skills',
              name: 'Skills',
              required: false,
              layout: {
                type: 'grid',
                columns: 2,
                gap: 20,
                alignment: 'left'
              },
              constraints: {
                minHeight: 80,
                allowResize: true,
                allowMove: true,
                allowDelete: true
              },
              elements: [
                {
                  id: 'skills-title',
                  type: 'text',
                  x: 60,
                  y: 600,
                  width: 640,
                  height: 30,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: 'SKILLS',
                    editable: true
                  },
                  styling: {
                    fontSize: 16,
                    fontFamily: 'Arial',
                    fontWeight: 'bold',
                    color: '#2c3e50',
                    textAlign: 'left'
                  }
                }
              ]
            }
          ]
        }
      ],
      globalStyles: {
        primaryColor: '#3498db',
        secondaryColor: '#2c3e50',
        accentColor: '#e74c3c',
        backgroundColor: '#ffffff',
        textColor: '#2c3e50',
        fontFamily: 'Arial',
        fontSize: {
          small: 10,
          medium: 12,
          large: 16,
          xlarge: 24
        }
      },
      variables: {
        primaryColor: {
          type: 'color',
          defaultValue: '#3498db',
          label: 'Primary Color',
          description: 'Main accent color used throughout the template'
        },
        fontFamily: {
          type: 'font',
          defaultValue: 'Arial',
          label: 'Font Family',
          description: 'Primary font used for text elements'
        },
        spacing: {
          type: 'size',
          defaultValue: 20,
          label: 'Section Spacing',
          description: 'Space between sections'
        }
      }
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
  // More modern templates...
];