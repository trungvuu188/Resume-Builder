import { CVTemplate } from '@/types';

export const professionalTemplates: CVTemplate[] = [
  {
    id: 'professional-classic-001',
    name: 'Professional Classic',
    category: 'professional',
    tags: ['professional', 'classic', 'business', 'formal'],
    thumbnail: '/templates/professional-classic-001-thumb.jpg',
    preview: '/templates/professional-classic-001-preview.jpg',
    industry: ['Finance', 'Healthcare', 'Education', 'Engineering'],
    description: 'A timeless professional design perfect for traditional industries',
    structure: {
      pages: [
        {
          id: 'page-1',
          name: 'Main Page',
          dimensions: { width: 794, height: 1123 },
          margins: { top: 50, right: 50, bottom: 50, left: 50 },
          backgroundColor: '#ffffff',
          sections: [
            {
              id: 'header-section',
              type: 'header',
              name: 'Header',
              required: true,
              layout: {
                type: 'fixed',
                alignment: 'center'
              },
              constraints: {
                minHeight: 150,
                maxHeight: 250,
                allowResize: true,
                allowMove: false,
                allowDelete: false
              },
              elements: [
                {
                  id: 'name-title',
                  type: 'text',
                  x: 100,
                  y: 80,
                  width: 594,
                  height: 60,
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
                    fontSize: 36,
                    fontFamily: 'Times New Roman',
                    fontWeight: 'bold',
                    color: '#1a1a1a',
                    textAlign: 'center'
                  }
                },
                {
                  id: 'contact-line',
                  type: 'text',
                  x: 100,
                  y: 150,
                  width: 594,
                  height: 30,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: '{{personalInfo.email}} • {{personalInfo.phone}} • {{personalInfo.address}}',
                    editable: true
                  },
                  styling: {
                    fontSize: 12,
                    fontFamily: 'Times New Roman',
                    fontWeight: 'normal',
                    color: '#4a4a4a',
                    textAlign: 'center'
                  }
                },
                {
                  id: 'header-line',
                  type: 'shape',
                  x: 100,
                  y: 190,
                  width: 594,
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
                    backgroundColor: '#1a1a1a',
                    borderWidth: 0
                  }
                }
              ]
            },
            {
              id: 'summary-section',
              type: 'custom',
              name: 'Professional Summary',
              required: false,
              layout: {
                type: 'flow',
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
                  id: 'summary-title',
                  type: 'text',
                  x: 100,
                  y: 220,
                  width: 594,
                  height: 25,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: 'PROFESSIONAL SUMMARY',
                    editable: true
                  },
                  styling: {
                    fontSize: 14,
                    fontFamily: 'Times New Roman',
                    fontWeight: 'bold',
                    color: '#1a1a1a',
                    textAlign: 'left'
                  }
                },
                {
                  id: 'summary-content',
                  type: 'text',
                  x: 100,
                  y: 250,
                  width: 594,
                  height: 80,
                  rotation: 0,
                  opacity: 1,
                  visible: true,
                  locked: false,
                  layerId: 'content',
                  zIndex: 1,
                  properties: {
                    content: 'Experienced professional with a strong background in [your field]. Proven track record of [key achievements]. Seeking to leverage expertise in [relevant skills] to contribute to [target company/role].',
                    editable: true
                  },
                  styling: {
                    fontSize: 11,
                    fontFamily: 'Times New Roman',
                    fontWeight: 'normal',
                    color: '#1a1a1a',
                    textAlign: 'left'
                  }
                }
              ]
            }
          ]
        }
      ],
      globalStyles: {
        primaryColor: '#1a1a1a',
        secondaryColor: '#4a4a4a',
        accentColor: '#2c5aa0',
        backgroundColor: '#ffffff',
        textColor: '#1a1a1a',
        fontFamily: 'Times New Roman',
        fontSize: {
          small: 9,
          medium: 11,
          large: 14,
          xlarge: 36
        }
      },
      variables: {
        primaryColor: {
          type: 'color',
          defaultValue: '#1a1a1a',
          label: 'Primary Color',
          description: 'Main text color'
        },
        fontFamily: {
          type: 'font',
          defaultValue: 'Times New Roman',
          label: 'Font Family',
          description: 'Primary font for all text'
        }
      }
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];