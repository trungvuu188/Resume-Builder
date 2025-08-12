export interface Point {
    x: number;
    y: number;
}

export interface Size {
    width: number;
    height: number;
}

export interface Spacing {
    top: number;
    right: number;
    bottom: number;
    left: number;
}

export interface CanvasObject {
    id: string;
    type: 'text' | 'image' | 'shape' | 'group';
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    opacity: number;
    visible: boolean;
    locked: boolean;
    layerId: string;
    zIndex: number;
    properties: Record<string, any>;
    styling: ElementStyling;
}

export interface ElementStyling {
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
    textAlign?: 'left' | 'center' | 'right' | 'justify';
    color?: string;
    opacity?: number;
}

export interface TextElement extends CanvasObject {
    type: 'text';
    content: string;
    placeholder?: string;
    editable: boolean;
}

export interface ImageElement extends CanvasObject {
    type: 'image';
    src: string;
    originalSrc: string;
    alt: string;
    // filters?: ImageFilter[];
}

export interface ShapeElement extends CanvasObject {
    type: 'shape';
    shapeType: 'rectangle' | 'circle' | 'triangle' | 'line';
    cornerRadius?: number;
}

export interface CanvasLayer {
    id: string;
    name: string;
    visible: boolean;
    locked: boolean;
    objects: string[];
    zIndex: number;
}

export interface CVTemplate {
    id: string;
    name: string;
    category: 'professional' | 'creative' | 'academic' | 'modern' | 'minimal';
    tags: string[];
    thumbnail: string;
    preview: string;
    industry: string[];
    description: string;
    structure: {
        pages: TemplatePage[];
        globalStyles: GlobalStyles;
        variables: TemplateVariables;
    };
    createdAt: string;
    updatedAt: string;
}

export interface TemplatePage {
    id: string;
    name: string;
    dimensions: Size;
    margins: Spacing;
    sections: TemplateSection[];
    backgroundColor: string;
}

export interface TemplateSection {
    id: string;
    type: 'header' | 'experience' | 'education' | 'skills' | 'custom' | 'contact';
    name: string;
    required: boolean;
    elements: CanvasObject[];
    layout: SectionLayout;
    constraints: SectionConstraints;
}

export interface SectionLayout {
    type: 'fixed' | 'flow' | 'grid';
    columns?: number;
    gap?: number;
    alignment: 'left' | 'center' | 'right';
}

export interface SectionConstraints {
    minHeight?: number;
    maxHeight?: number;
    allowResize: boolean;
    allowMove: boolean;
    allowDelete: boolean;
}

export interface GlobalStyles {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    backgroundColor: string;
    textColor: string;
    fontFamily: string;
    fontSize: {
        small: number;
        medium: number;
        large: number;
        xlarge: number;
    };
}

export interface TemplateVariables {
    [key: string]: {
        type: 'text' | 'color' | 'font' | 'size';
        defaultValue: any;
        label: string;
        description?: string;
    };
}

export interface UserData {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        address: string;
        website?: string;
        linkedin?: string;
        photo?: string;
    };
    experience: WorkExperience[];
    education: Education[];
    skills: Skill[];
    languages: Language[];
    customSections: CustomSection[];
}

export interface WorkExperience {
    id: string;
    jobTitle: string;
    company: string;
    location: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description: string;
}

export interface Education {
    id: string;
    degree: string;
    institution: string;
    location: string;
    graduationDate: string;
    gpa?: string;
    description?: string;
}

export interface Skill {
    id: string;
    name: string;
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    category: string;
}

export interface Language {
    id: string;
    name: string;
    proficiency: 'basic' | 'conversational' | 'fluent' | 'native';
}

export interface CustomSection {
    id: string;
    title: string;
    content: string;
    type: 'text' | 'list' | 'timeline';
}

export type Tool = 'select' | 'text' | 'image' | 'rectangle' | 'circle' | 'line' | 'move';

export interface CanvasState {
    canvas: {
        dimensions: Size;
        zoom: number;
        viewport: Point;
        backgroundColor: string;
    };
    objects: {
        byId: Record<string, CanvasObject>;
        allIds: string[];
    };
    layers: {
        byId: Record<string, CanvasLayer>;
        allIds: string[];
    };
    selection: {
        selectedIds: string[];
        clipboard: CanvasObject[];
    };
    history: {
        past: CanvasState[];
        present: CanvasState;
        future: CanvasState[];
    };
}

export interface UIState {
    activeTool: Tool;
    sidebarCollapsed: boolean;
    propertyPanelVisible: boolean;
    templateGalleryVisible: boolean;
    loading: boolean;
    error: string | null;
    modals: {
        export: boolean;
        save: boolean;
        load: boolean;
        imageUpload: boolean;
    };
}

export interface TemplateState {
    templates: CVTemplate[];
    selectedTemplate: CVTemplate | null;
    loading: boolean;
    error: string | null;
    filters: {
        category: string[];
        industry: string[];
        searchQuery: string;
    };
}

export interface AppState {
    canvas: CanvasState;
    ui: UIState;
    templates: TemplateState;
    user: UserData;
}