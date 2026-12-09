// Data schema and structure definitions for the CMS

export const CMS_CONFIG = {
  // Master password stored as hash (in production, use proper hashing)
  masterPasswordHash: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', // 'password' hash
  
  // Image element type options
  imageElements: [
    'is--hero',
    'is--grid',
    'is--desktop',
    'is--desktopcut',
    'is--mobile',
    'is--mobileframe',
    'is--video',
    'is--slideshow',
    'is--large',
    'is--xlarge',
    'is--small',
    'is--caption',
    'is--text',
    'is--section',
    'is--quote',
    'is--bold',
    'is--link',
    'is--dim',
    'is--light',
  ],
  
  // Background color options
  backgroundColors: [
    'cs--bgcol--1',
    'cs--bgcol--2',
    'cs--bgcol--3',
    'cs--bgcol--4',
    'cs--bgcol--6',
    'cs--bgcol--7',
    'cs--bgcol--8',
  ],
  
  // Disciplines available for metadata
  disciplines: [
    'UX Research',
    'Information Architecture',
    'Visual Design',
    'Front-end Development',
    'Brand Strategy',
    'Product Strategy',
    'Interaction Design',
    'User Testing',
    'Web Development',
  ],
};

// Case Study Data Structure
export const createCaseStudyTemplate = () => ({
  id: '', // slug, e.g., 'gracetoronto'
  title: '', // e.g., 'Grace Toronto'
  year: new Date().getFullYear(),
  description: '', // Short description shown on homepage
  caseStudyType: 'long-form', // 'long-form' or 'visual-first'
  
  // Hero section
  heroBanner: {
    imagePath: '', // relative path to image
    altText: '',
  },
  
  // Hero text content
  heroHeading: '', // Main heading in hero
  heroSubheading: '', // Subheading in hero
  heroDescription: '', // Initial description in hero
  
  // Metadata section
  metadata: {
    role: '', // e.g., 'Lead Designer and Developer'
    timeline: '', // e.g., '6 months to launch'
    tools: [], // Array of tool names
    disciplines: [], // Array of discipline tags
    client: '', // Client name
    year: new Date().getFullYear(),
  },
  
  // Main content sections (for long-form)
  sections: [], // Array of section objects
  
  // Visual-first content (pull quotes and images)
  visualContent: [], // Array of visual content blocks
  
  // Settings
  settings: {
    visible: true, // Show on homepage?
    passwordProtected: false, // Require password to view?
    bodyClass: '', // CSS body class for theming
  },
});

// Section structure for long-form case studies
export const createSectionTemplate = () => ({
  id: '', // For anchors, e.g., 'case-study-brief'
  number: 1, // Section number
  title: '', // e.g., 'The Brief'
  content: [], // Array of content blocks
});

// Content block structure
export const createContentBlockTemplate = (type = 'text') => {
  const templates = {
    text: {
      type: 'text',
      content: '', // HTML or plain text
    },
    image: {
      type: 'image',
      imagePath: '',
      altText: '',
      caption: '',
      imageElement: 'is--desktop', // from CMS_CONFIG.imageElements
      backgroundColor: '', // optional, from CMS_CONFIG.backgroundColors
      hasCaption: false,
    },
    quote: {
      type: 'quote',
      content: '', // Quote text
      imageElement: 'is--quote',
    },
    metadata: {
      type: 'metadata',
      items: [], // Array of {key, value} pairs
    },
  };
  
  return templates[type] || templates.text;
};

// Visual-first content block
export const createVisualContentTemplate = () => ({
  type: 'pull-quote', // 'pull-quote' or 'image'
  content: '', // For pull quotes
  imagePath: '', // For images
  altText: '', // For images
  imageElement: 'is--large', // For images
  backgroundColor: '', // optional
});

// Default case study data file structure
export const createDataStore = () => ({
  version: '1.0',
  lastUpdated: new Date().toISOString(),
  caseStudies: [],
  metadata: {
    totalCaseStudies: 0,
  },
});
