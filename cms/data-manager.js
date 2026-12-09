// CMS Data Manager - handles all data operations

export class CMSDataManager {
  constructor() {
    this.storageKey = 'caseStudiesData';
    this.caseStudies = this.loadFromStorage();
  }

  loadFromStorage() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading data from storage:', error);
      return [];
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.caseStudies));
      return true;
    } catch (error) {
      console.error('Error saving data to storage:', error);
      return false;
    }
  }

  // Case Study operations
  getAllCaseStudies() {
    return this.caseStudies;
  }

  getCaseStudyById(id) {
    return this.caseStudies.find(cs => cs.id === id);
  }

  createCaseStudy(caseStudyData) {
    this.caseStudies.push(caseStudyData);
    this.saveToStorage();
    return caseStudyData;
  }

  updateCaseStudy(id, caseStudyData) {
    const index = this.caseStudies.findIndex(cs => cs.id === id);
    if (index !== -1) {
      this.caseStudies[index] = { ...this.caseStudies[index], ...caseStudyData };
      this.saveToStorage();
      return this.caseStudies[index];
    }
    return null;
  }

  deleteCaseStudy(id) {
    const index = this.caseStudies.findIndex(cs => cs.id === id);
    if (index !== -1) {
      this.caseStudies.splice(index, 1);
      this.saveToStorage();
      return true;
    }
    return false;
  }

  // Export data as JSON
  exportJSON() {
    return {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      caseStudies: this.caseStudies
    };
  }

  // Import data from JSON
  importJSON(jsonData) {
    try {
      if (jsonData.caseStudies && Array.isArray(jsonData.caseStudies)) {
        this.caseStudies = jsonData.caseStudies;
        this.saveToStorage();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error importing JSON:', error);
      return false;
    }
  }

  // Export single case study as JSON
  exportCaseStudyJSON(id) {
    const cs = this.getCaseStudyById(id);
    if (cs) {
      return {
        version: '1.0',
        exportedAt: new Date().toISOString(),
        caseStudy: cs
      };
    }
    return null;
  }
}

// HTML File Manager - handles file operations
export class HTMLFileManager {
  constructor(basePath = '') {
    this.basePath = basePath;
  }

  async saveHTMLFile(caseStudyId, htmlContent) {
    // This would need backend support in production
    // For now, return a downloadable blob
    const blob = new Blob([htmlContent], { type: 'text/html' });
    return blob;
  }

  async uploadImage(caseStudyId, file) {
    // This would need backend support for actual file uploads
    // For now, create a data URL
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          dataUrl: e.target.result,
          name: file.name,
          size: file.size
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  downloadJSON(data, filename) {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    this.downloadFile(blob, filename);
  }
}

// Authentication helper
export class AuthenticationManager {
  constructor(masterPassword = 'password') {
    this.masterPassword = masterPassword;
    this.sessionKey = 'cmsSessionAuth';
  }

  authenticate(password) {
    if (password === this.masterPassword) {
      sessionStorage.setItem(this.sessionKey, 'authenticated');
      return true;
    }
    return false;
  }

  isAuthenticated() {
    return sessionStorage.getItem(this.sessionKey) === 'authenticated';
  }

  logout() {
    sessionStorage.removeItem(this.sessionKey);
  }

  validatePassword(caseStudyPassword, inputPassword) {
    return caseStudyPassword === inputPassword;
  }
}

// Image upload handler
export class ImageUploadHandler {
  constructor() {
    this.maxFileSize = 10 * 1024 * 1024; // 10MB
    this.allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  }

  validateFile(file) {
    if (file.size > this.maxFileSize) {
      return { valid: false, error: `File size exceeds ${this.maxFileSize / 1024 / 1024}MB limit` };
    }

    if (!this.allowedTypes.includes(file.type)) {
      return { valid: false, error: 'File type not allowed. Use JPG, PNG, GIF, or WebP.' };
    }

    return { valid: true };
  }

  async readFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          dataUrl: e.target.result,
          name: file.name,
          type: file.type,
          size: file.size
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  generateImagePath(caseStudySlug, filename) {
    return `../assets/projects/${caseStudySlug}/${filename}`;
  }
}

// Content validator
export class ContentValidator {
  validateCaseStudy(caseStudy) {
    const errors = [];

    if (!caseStudy.id || caseStudy.id.trim() === '') {
      errors.push('Case Study ID is required');
    }

    if (!caseStudy.title || caseStudy.title.trim() === '') {
      errors.push('Title is required');
    }

    if (!caseStudy.heroBanner || !caseStudy.heroBanner.imagePath) {
      errors.push('Hero banner image path is required');
    }

    if (caseStudy.caseStudyType === 'long-form') {
      if (!caseStudy.sections || caseStudy.sections.length === 0) {
        errors.push('At least one section is required for long-form case study');
      }
    } else if (caseStudy.caseStudyType === 'visual-first') {
      if (!caseStudy.visualContent || caseStudy.visualContent.length === 0) {
        errors.push('At least one visual content block is required');
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  validateSection(section) {
    const errors = [];

    if (!section.id || section.id.trim() === '') {
      errors.push('Section ID is required');
    }

    if (!section.title || section.title.trim() === '') {
      errors.push('Section title is required');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  validateContentBlock(block) {
    const errors = [];

    switch (block.type) {
      case 'text':
        if (!block.content || block.content.trim() === '') {
          errors.push('Text content is required');
        }
        break;
      case 'image':
        if (!block.imagePath || block.imagePath.trim() === '') {
          errors.push('Image path is required');
        }
        break;
      case 'quote':
        if (!block.content || block.content.trim() === '') {
          errors.push('Quote content is required');
        }
        break;
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
}
