import { CVTemplate } from '@/types';

export const creativeTemplates: CVTemplate[] = [
  {
    id: 'creative-modern-001',
    name: 'Creative Modern',
    category: 'creative',
    tags: ['creative', 'modern', 'colorful', 'artistic'],
    thumbnail: '/templates/creative-modern-001-thumb.jpg',
    preview: '/templates/creative-modern-001-preview.jpg',
    industry: ['Design', 'Marketing', 'Media', 'Arts'],
    description: 'A vibrant, creative design perfect for artistic and design roles',
    structure: {
      pages: [
        {
          id: 'page-1',
          name: 'Main Page',
          dimensions: { width: 794, height: 1123 },
          margins: { top: 40, right: 40, bottom: 40, left: 40 },
          backgroundColor: '#f8f9fa',
          sections: [
            {
              id: 'sidebar-section',
              type: 'custom',
              name: 'Sidebar',
              required: true,
              layout: {
                type: 'fixed',
                alignment: 'left'
              },
              constraints: {
                minHeight: 1000,
                allowResize: false,
                allowMove: false,
                allowDelete: false
              },
              elements: [
                {
                  id: 'sidebar-background',
                  type: 'shape',
                  x: 40,
                  y: 40,
                  width: 250,
                  height: 1043,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: true,
                  layerId: 'background',
                  zIndex: 0,
                  properties: {
                    shapeType: 'rectangle'
                  },
                  styling: {
                    backgroundColor: '#667eea',
                    borderWidth: 0
                  }
                },
                {
                  id: 'profile-photo-creative',
                  type: 'image',
                  x: 90,
                  y: 80,
                  width: 150,
                  height: 150,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    src: '{{personalInfo.photo}}',
                    placeholder: '/images/placeholder-avatar.jpg',
                    borderRadius: 75
                  },
                  styling: {
                    borderColor: '#ffffff',
                    borderWidth: 4
                  }
                },
                {
                  id: 'name-creative',
                  type: 'text',
                  x: 60,
                  y: 250,
                  width: 210,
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
                    fontSize: 24,
                    fontFamily: 'Arial',
                    fontWeight: 'bold',
                    color: '#ffffff',
                    textAlign: 'center'
                  }
                }
              ]
            },
            {
              id: 'main-section',
              type: 'custom',
              name: 'Main Content',
              required: true,
              layout: {
                type: 'flow',
                alignment: 'left'
              },
              constraints: {
                minHeight: 800,
                allowResize: true,
                allowMove: false,
                allowDelete: false
              },
              elements: [
                {
                  id: 'experience-title-creative',
                  type: 'text',
                  x: 320,
                  y: 80,
                  width: 400,
                  height: 40,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: 'EXPERIENCE',
                    editable: true
                  },
                  styling: {
                    fontSize: 20,
                    fontFamily: 'Arial',
                    fontWeight: 'bold',
                    color: '#667eea',
                    textAlign: 'left'
                  }
                }
              ]
            }
          ]
        }
      ],
      globalStyles: {
        primaryColor: '#667eea',
        secondaryColor: '#764ba2',
        accentColor: '#f093fb',
        backgroundColor: '#f8f9fa',
        textColor: '#2d3748',
        fontFamily: 'Arial',
        fontSize: {
          small: 10,
          medium: 12,
          large: 16,
          xlarge: 24
        }
      },
      variables: {
        sidebarColor: {
          type: 'color',
          defaultValue: '#667eea',
          label: 'Sidebar Color',
          description: 'Color of the left sidebar background'
        },
        accentColor: {
          type: 'color',
          defaultValue: '#f093fb',
          label: 'Accent Color',
          description: 'Secondary accent color for highlights'
        }
      }
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];