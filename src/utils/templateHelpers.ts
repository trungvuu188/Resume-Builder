import * as fabric from 'fabric';
import { CVTemplate, CanvasObject, UserData } from '@/types';

export const bindUserDataToTemplate = (
  template: CVTemplate,
  userData: UserData
): CVTemplate => {
  const boundTemplate = JSON.parse(JSON.stringify(template)); // Deep clone

  // Recursively replace template variables with user data
  const replaceVariables = (obj: any): any => {
    if (typeof obj === 'string') {
      return obj.replace(/\{\{([^}]+)\}\}/g, (match, path) => {
        return getNestedValue(userData, path) || match;
      });
    }
    
    if (Array.isArray(obj)) {
      return obj.map(replaceVariables);
    }
    
    if (obj && typeof obj === 'object') {
      const result: any = {};
      for (const [key, value] of Object.entries(obj)) {
        result[key] = replaceVariables(value);
      }
      return result;
    }
    
    return obj;
  };

  return replaceVariables(boundTemplate);
};

const getNestedValue = (obj: any, path: string): any => {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : null;
  }, obj);
};

export const generateDynamicSections = (
  template: CVTemplate,
  userData: UserData
): CVTemplate => {
  const enhancedTemplate = JSON.parse(JSON.stringify(template));

  enhancedTemplate.structure.pages.forEach((page: any) => {
    page.sections.forEach((section: any) => {
      switch (section.type) {
        case 'experience':
          section.elements = [
            ...section.elements,
            ...generateExperienceElements(userData.experience, section)
          ];
          break;
          
        case 'education':
          section.elements = [
            ...section.elements,
            ...generateEducationElements(userData.education, section)
          ];
          break;
          
        case 'skills':
          section.elements = [
            ...section.elements,
            ...generateSkillsElements(userData.skills, section)
          ];
          break;
      }
    });
  });

  return enhancedTemplate;
};

const generateExperienceElements = (experiences: any[], section: any): CanvasObject[] => {
  const elements: CanvasObject[] = [];
  let currentY = section.elements[section.elements.length - 1]?.y + 50 || 280;

  experiences.forEach((experience, index) => {
    // Job title and company
    elements.push({
      id: `experience-${index}-title`,
      type: 'text',
      x: 60,
      y: currentY,
      width: 400,
      height: 25,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: 1,
      properties: {
        content: `${experience.jobTitle} at ${experience.company}`,
        editable: true
      },
      styling: {
        fontSize: 14,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'left'
      }
    });

    // Dates and location
    elements.push({
      id: `experience-${index}-meta`,
      type: 'text',
      x: 60,
      y: currentY + 25,
      width: 400,
      height: 20,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: 1,
      properties: {
        content: `${experience.startDate} - ${experience.endDate || 'Present'} | ${experience.location}`,
        editable: true
      },
      styling: {
        fontSize: 11,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#7f8c8d',
        textAlign: 'left'
      }
    });

    // Description
    elements.push({
      id: `experience-${index}-description`,
      type: 'text',
      x: 60,
      y: currentY + 50,
      width: 640,
      height: 60,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: 1,
      properties: {
        content: experience.description,
        editable: true
      },
      styling: {
        fontSize: 11,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#2c3e50',
        textAlign: 'left'
      }
    });

    currentY += 120;
  });

  return elements;
};

const generateEducationElements = (education: any[], section: any): CanvasObject[] => {
  const elements: CanvasObject[] = [];
  let currentY = section.elements[section.elements.length - 1]?.y + 40 || 480;

  education.forEach((edu, index) => {
    elements.push({
      id: `education-${index}-degree`,
      type: 'text',
      x: 60,
      y: currentY,
      width: 400,
      height: 25,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: 1,
      properties: {
        content: `${edu.degree} - ${edu.institution}`,
        editable: true
      },
      styling: {
        fontSize: 12,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'left'
      }
    });

    elements.push({
      id: `education-${index}-meta`,
      type: 'text',
      x: 60,
      y: currentY + 25,
      width: 400,
      height: 20,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: 1,
      properties: {
        content: `${edu.graduationDate} | ${edu.location}`,
        editable: true
      },
      styling: {
        fontSize: 10,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#7f8c8d',
        textAlign: 'left'
      }
    });

    currentY += 55;
  });

  return elements;
};

const generateSkillsElements = (skills: any[], section: any): CanvasObject[] => {
  const elements: CanvasObject[] = [];
  let currentY = section.elements[section.elements.length - 1]?.y + 40 || 630;

  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, any[]>);

  Object.entries(skillsByCategory).forEach(([category, categorySkills], categoryIndex) => {
    // Category title
    elements.push({
      id: `skills-category-${categoryIndex}`,
      type: 'text',
      x: 60,
      y: currentY,
      width: 200,
      height: 20,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: 1,
      properties: {
        content: category,
        editable: true
      },
      styling: {
        fontSize: 11,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'left'
      }
    });

    // Skills list
    const skillNames = categorySkills.map(skill => skill.name).join(', ');
    elements.push({
      id: `skills-list-${categoryIndex}`,
      type: 'text',
      x: 60,
      y: currentY + 20,
      width: 640,
      height: 40,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      layerId: 'content',
      zIndex: 1,
      properties: {
        content: skillNames,
        editable: true
      },
      styling: {
        fontSize: 10,
        fontFamily: 'Arial',
        fontWeight: 'normal',
        color: '#2c3e50',
        textAlign: 'left'
      }
    });

    currentY += 70;
  });

  return elements;
};

export const loadTemplateToCanvas = async (
  template: CVTemplate,
  fabricCanvas: fabric.Canvas,
  userData?: UserData
): Promise<void> => {
  // Clear existing canvas
  fabricCanvas.clear();

  // Bind user data if provided
  const finalTemplate = userData 
    ? generateDynamicSections(bindUserDataToTemplate(template, userData), userData)
    : template;

  // Set canvas dimensions and background
  const page = finalTemplate.structure.pages[0];
  fabricCanvas.setDimensions({
    width: page.dimensions.width,
    height: page.dimensions.height
  });
  fabricCanvas.backgroundColor = page.backgroundColor;

  // Load elements onto canvas
  for (const section of page.sections) {
    for (const element of section.elements) {
      const fabricObject = await createFabricObjectFromTemplate(element);
      if (fabricObject) {
        fabricCanvas.add(fabricObject);
      }
    }
  }

  fabricCanvas.requestRenderAll();
};

const createFabricObjectFromTemplate = async (
  element: CanvasObject
): Promise<fabric.Object | null> => {
  switch (element.type) {
    case 'text':
      const textbox = new fabric.Textbox(element.properties.content, {
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        fontSize: element.styling.fontSize,
        fontFamily: element.styling.fontFamily,
        fontWeight: element.styling.fontWeight,
        fill: element.styling.color,
        textAlign: element.styling.textAlign,
        angle: element.rotation,
        opacity: element.opacity,
        selectable: !element.locked,
        evented: !element.locked
      });
      return textbox;

    case 'shape':
      let shape: fabric.Object;
      
      if (element.properties.shapeType === 'rectangle') {
        shape = new fabric.Rect({
          left: element.x,
          top: element.y,
          width: element.width,
          height: element.height,
          fill: element.styling.backgroundColor,
          stroke: element.styling.borderColor,
          strokeWidth: element.styling.borderWidth,
          angle: element.rotation,
          opacity: element.opacity,
          selectable: !element.locked,
          evented: !element.locked
        });
      } else if (element.properties.shapeType === 'circle') {
        shape = new fabric.Circle({
          left: element.x,
          top: element.y,
          radius: element.width / 2,
          fill: element.styling.backgroundColor,
          stroke: element.styling.borderColor,
          strokeWidth: element.styling.borderWidth,
          angle: element.rotation,
          opacity: element.opacity,
          selectable: !element.locked,
          evented: !element.locked
        });
      } else {
        return null;
      }
      
      return shape;

    case 'image':
      if (element.properties.src && element.properties.src !== '{{personalInfo.photo}}') {
        try {
          const img = await loadImageFromUrl(element.properties.src);
          const fabricImage = new fabric.Image(img, {
            left: element.x,
            top: element.y,
            width: element.width,
            height: element.height,
            angle: element.rotation,
            opacity: element.opacity,
            selectable: !element.locked,
            evented: !element.locked
          });
          return fabricImage;
        } catch (error) {
          console.warn('Failed to load image:', element.properties.src);
          return null;
        }
      }
      return null;

    default:
      return null;
  }
};

const loadImageFromUrl = (url: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = url;
  });
};