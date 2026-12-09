# Case Study CMS - User Guide

## Overview

This is a complete backend CMS (Content Management System) for managing all case studies on your portfolio website. It allows you to create, edit, and manage both long-form and visual-first case studies without touching code.

## How It Works

### Architecture (Hybrid Approach)

The CMS uses a **hybrid deployment strategy**:

1. **Data Storage**: JSON data stored in browser's `localStorage`
   - Simple, free, and no backend required
   - Data persists across browser sessions
   - Can be backed up/exported as JSON file

2. **UI/Editor**: Interactive HTML/JavaScript interface
   - Runs entirely in your browser
   - Full visual editing experience
   - Can be deployed locally OR at `/cms` on your website

3. **HTML Generation**: Converts JSON data to static HTML files
   - Generated HTML matches your existing site structure exactly
   - Downloads as standalone `.html` files
   - Can be directly copied to `/portfolio` directory

4. **Authentication**: Light password protection
   - Single master password protects CMS access
   - Individual case studies can also be password-protected
   - Case studies can be hidden from homepage

### Deployment Options

#### Option A: Local Deployment (Recommended for now)
- Run directly on your Mac by opening `cms/index.html` in browser
- No server needed
- Full control, no security risks
- Data stored locally on your Mac

#### Option B: Website Deployment  
- Deploy `cms/` folder to your website at `seanreibling.com/cms`
- Access from anywhere
- Same local storage approach
- Password protection prevents unauthorized access

## Getting Started

### 1. Opening the CMS

**Local:** 
```
Open in browser: /cms/index.html
```

**Website:** 
```
Navigate to: seanreibling.com/cms
```

### 2. Authentication

On first load, you'll see a password prompt:
- **Master Password**: `password` (change this in `cms/index.html` line ~350)

Enter the password to access the CMS.

### 3. Creating a Case Study

1. Click **"+ New Case Study"** button
2. Fill in the **Basic Info** tab:
   - Case Study ID (slug): e.g., `gracetoronto`
   - Title: e.g., `Grace Toronto`
   - Type: Choose `long-form` or `visual-first`
   - Description: Brief overview shown on homepage
   - Year: Publication year

3. Fill in the **Hero Section** tab:
   - Banner image path: `../assets/projects/graceto/banner.png`
   - Heading and description

4. Fill in the **Metadata** tab (optional but recommended):
   - Role, timeline, tools, disciplines, client

5. Add content in the **Content** tab:
   - For long-form: Add sections with text blocks, images, quotes
   - For visual-first: Add pull quotes and images alternately

6. Configure **Settings**:
   - Visible on homepage (yes/no)
   - Password protected (yes/no)
   - Custom CSS body class for styling

7. Click **"Save Changes"** to save

### 4. Editing Case Studies

1. Select a case study from the sidebar
2. All tabs populate with existing data
3. Make changes to any section
4. Click **"Save Changes"**

### 5. Generating HTML Files

For each case study:
1. Go to the **Settings** tab
2. Click **"Generate & Download HTML"**
3. This generates a complete HTML file matching your site structure
4. File downloads to your computer
5. Copy the file to `/portfolio` directory and rename it to `[caseStudyId].html`

Example:
```
Downloaded: case-study-gracetoronto.html
Renamed to: gracetoronto.html
Copied to: /portfolio/gracetoronto.html
```

## Content Types & Features

### Image Element Types (20 options)

Your site supports these image element classes. Use them to control how images display:

- `is--hero` - Full-width hero images
- `is--desktop` - Desktop-sized images
- `is--desktopcut` - Desktop images with custom crop
- `is--mobile` - Mobile-optimized images
- `is--mobileframe` - Mobile images with frame effect
- `is--grid` - Grid layout images
- `is--slideshow` - Slideshow/carousel
- `is--video` - Video embeds
- `is--large` - Large images
- `is--xlarge` - Extra large images
- `is--small` - Small images
- `is--caption` - Images with captions
- `is--quote` - Pull quote blocks
- `is--text` - Text content blocks
- `is--section` - Section headers
- `is--bold` - Bold text
- `is--link` - Linked content
- `is--dim` - Dimmed/faded images
- `is--light` - Light colored content

### Background Colors (7 options)

Apply these background colors to image containers:

- `cs--bgcol--1` through `cs--bgcol--8` (note: 5 is skipped)

Each color corresponds to your site's color palette.

### Case Study Types

#### Long-form Case Studies
Structure:
- Hero section with banner, title, description
- Metadata (role, timeline, tools, disciplines, client)
- Multiple sections (numbered 01, 02, 03, etc.)
- Each section can contain:
  - Text paragraphs
  - Images with captions
  - Pull quotes
  - Metadata blocks

**Example**: Grace Toronto, Urban Barn

#### Visual-first Case Studies
Structure:
- Hero section
- Metadata
- Alternating pull quotes and images
- Minimal text, emphasis on visual storytelling

**Example**: Design Grad Show (if using this format)

## Data Management

### Backing Up Your Data

The CMS stores all data in browser `localStorage`. To back up:

1. Open CMS
2. Go to developer console (`F12`)
3. Run:
```javascript
const data = JSON.parse(localStorage.getItem('caseStudiesData'));
console.log(JSON.stringify(data, null, 2));
```
4. Copy the output and save to a `.json` file

### Restoring Data

If you lose your data or switch browsers:

1. Get your backup `.json` file
2. Open CMS
3. Go to developer console
4. Run:
```javascript
localStorage.setItem('caseStudiesData', JSON.stringify(YOUR_DATA_HERE));
location.reload();
```

### Exporting Individual Case Studies

The CMS can export single case studies as JSON:
1. Select case study
2. Settings tab
3. Click "Export as JSON" (feature coming soon)

This creates a shareable version that can be imported elsewhere.

## Password Protection

### Master Password (CMS Access)

Located in `cms/index.html` around line 350:

```javascript
const MASTER_PASSWORD = 'password'; // Change this!
```

**Important**: Change this to something secure before deploying to your website!

### Case Study Password Protection

Each case study can have its own password:

1. Edit case study
2. Settings tab
3. Check "Password protected"
4. When visitors try to view it, they'll be prompted for a password
5. Uses the same master password for all protected case studies

### Visibility Control

Each case study can be hidden from the homepage:

1. Edit case study
2. Settings tab
3. Uncheck "Visible on homepage"
4. Case study won't show in homepage listings
5. Can still be accessed directly via URL if you share it

## File Organization

```
/cms/
  ├── index.html              # Main CMS interface
  ├── data-schema.js          # Data structure definitions
  ├── html-generator.js       # Converts JSON to HTML
  ├── data-manager.js         # Data management utilities
  └── README.md               # This file
```

### Generated Files

When you generate HTML:
- File downloads to your computer
- Format: `case-study-[caseStudyId].html`
- Then manually copy to `/portfolio/` and rename to `[caseStudyId].html`

Example:
```
cms/data-schema.js           # Case study data templates
cms/html-generator.js        # HTML output generator
↓
Case Study JSON (in localStorage)
↓
Generate HTML button clicked
↓
Downloaded file
↓
Copied to /portfolio/gracetoronto.html
```

## Advanced Features (Future)

The following features are built into the structure but not yet fully implemented in the UI:

- Section editing modal with full content block management
- Visual content block editor (for visual-first case studies)
- File upload handler for direct image uploads
- Metadata import/export
- Bulk case study operations
- Version history

## Troubleshooting

### "localStorage is not available"
- Using Private/Incognito browser - switch to normal mode
- Clear browser cookies/cache
- Try a different browser

### HTML generation isn't working
- Verify all required fields are filled (marked in form)
- Check that case study ID is unique
- Try generating again

### Changes not saving
- Check browser console for errors (F12 → Console tab)
- Try refreshing the page
- Check if localStorage quota exceeded (rarely happens with this data size)

### Password not working
- Verify master password in `cms/index.html`
- Clear browser cache
- Try different browser

## Security Notes

**Current Setup (Recommended)**:
- Local-only deployment: No security risks
- Master password is optional for local use
- Data never leaves your machine

**Website Deployment Considerations**:
- CMS is accessible to anyone who knows the URL
- Master password provides basic protection
- For higher security: 
  - Use `.htaccess` for HTTP authentication
  - Implement IP whitelist
  - Use proper backend authentication

## Tips & Best Practices

1. **Save Frequently**: Click "Save Changes" after each edit
2. **Use Meaningful IDs**: Choose slugs that match your existing case studies (e.g., `gracetoronto`, `urban-barn`)
3. **Path Consistency**: Use relative paths for images: `../assets/projects/[slug]/image.png`
4. **Test Locally First**: Generate HTML and open locally before uploading
5. **Keep Backups**: Regularly export your data as JSON
6. **Change Master Password**: If deploying to website, change password from "password"
7. **Document Case Studies**: Use clear section titles and descriptions

## Questions or Issues?

This CMS is fully self-contained and can be extended. The code is modular:

- **UI Logic**: `cms/index.html` (look for `window.saveCaseStudy`, etc.)
- **Data Structures**: `cms/data-schema.js`
- **HTML Generation**: `cms/html-generator.js`
- **Utilities**: `cms/data-manager.js`

Each file is documented and can be modified as needed.

---

**Version**: 1.0  
**Last Updated**: December 2024  
**Status**: Beta (fully functional, some features coming soon)
