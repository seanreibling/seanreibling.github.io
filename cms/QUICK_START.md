# Quick Start Guide - Case Study CMS

## 🚀 Get Started in 2 Minutes

### 1. Open the CMS
Open this file in your browser:
```
/cms/index.html
```

**Or open this URL:**
```
file:///Users/seanreibling/Documents/Design/Personal/Website/seanreibling.github.io/cms/index.html
```

### 2. Authenticate
When the CMS loads, you'll see a password prompt.

**Enter password:** `password`

### 3. Create Your First Case Study
1. Click **"+ New Case Study"** button (bottom of left sidebar)
2. Fill in the form:
   - **Case Study ID**: `test-case` (no spaces, lowercase)
   - **Title**: `My Test Case Study`
   - **Type**: `Long-form`
   - **Description**: `A test case study`
   - **Year**: `2024`

3. Click the **"Hero Section"** tab:
   - **Banner Image**: `../assets/projects/graceto/seanreibling_project_graceto_sample.png`
   - **Alt Text**: `Test banner`
   - **Heading**: `This is a test case study`
   - **Description**: `Here's a description of the test.`

4. Click the **"Metadata"** tab (optional):
   - **Role**: `Designer`
   - **Timeline**: `3 months`
   - **Tools**: `Figma, Figma`
   - **Disciplines**: `UX Design`
   - **Client**: `Test Client`
   - **Year**: `2024`

5. Click **"Content"** tab:
   - Click **"+ Add Section"**
   - This creates a new section

6. Click **"Settings"** tab:
   - Make sure "Visible on homepage" is checked
   - Leave password protection unchecked

7. Click **"Save Changes"** (top right, blue button)
   - You should see: "Case study saved successfully!"

### 4. Generate HTML
1. Click **"Settings"** tab (if not already there)
2. Click **"Generate & Download HTML"** button
3. A new HTML file downloads to your computer
4. This file is your complete case study page!

### 5. Test the Generated HTML
1. Find the downloaded file (e.g., `case-study-test-case.html`)
2. Open it in your browser
3. You should see your complete case study page!

---

## 📝 Edit a Case Study

1. Click on a case study in the left sidebar
2. Edit any field
3. Click **"Save Changes"**
4. Done!

---

## 🎨 Available Features

### Image Types
When adding images, you can apply these styles:
- `is--hero` - Full width banner
- `is--desktop` - Desktop sized
- `is--mobile` - Mobile sized
- `is--large` - Large image
- `is--xlarge` - Extra large
- `is--small` - Small image
- `is--grid` - Grid layout
- `is--video` - Video embed
- `is--slideshow` - Carousel
- ... and 10 more options

### Background Colors
Apply to image containers:
- `cs--bgcol--1` through `cs--bgcol--8` (note: 5 is skipped)

### Case Study Types

**Long-form:**
- Multiple sections (numbered 01, 02, 03...)
- Each section has text, images, quotes
- Good for in-depth storytelling
- Example: Grace Toronto

**Visual-first:**
- Alternating pull quotes and images
- Minimal text
- Good for visual storytelling
- Example: Design Grad Show

---

## 🔒 Password Protection

### Change Master Password (Recommended if deploying to web)

1. Open `/cms/index.html` in a text editor
2. Find this line (around line 350):
```javascript
const MASTER_PASSWORD = 'password'; // Change this!
```

3. Change to something secure:
```javascript
const MASTER_PASSWORD = 'your-secure-password-here';
```

4. Save the file

### Protect Individual Case Studies

1. Edit a case study
2. Go to **Settings** tab
3. Check "Password protected"
4. Save
5. Visitors will be prompted for password before viewing

---

## 📱 Two Case Study Types Explained

### Type 1: Long-form (like Grace Toronto)

```
📄 Grace Toronto
├─ 01: The Brief
│  ├─ Text: "Before any design work began..."
│  ├─ Image: "Figure 1: Before/After"
│  └─ Quote: "Research made the core issue..."
├─ 02: Research
│  ├─ Text: "Before opening Figma..."
│  └─ Image: "Figure 2: Survey results"
├─ 03: Information Architecture
│  └─ ...more sections
└─ ...more sections
```

**Best for**: Detailed case studies with storytelling

### Type 2: Visual-first (like Design Grad Show)

```
🎨 Design Grad Show
├─ Pull Quote: "An inspiring quote here"
├─ Image: Large showcase image
├─ Pull Quote: "Another great quote"
├─ Image: Another showcase
└─ ...alternating content
```

**Best for**: Portfolio pieces emphasizing visuals

---

## 🗂️ File Organization

Your case studies will be organized like this:

```
/portfolio/
├─ gracetoronto.html         (existing)
├─ urbanbarn.html            (existing)
├─ test-case.html            (created by CMS)
└─ [your-new-cases].html     (created by CMS)
```

Image assets stay in:
```
/assets/projects/
├─ graceto/
├─ urban-barn/
└─ [slug]/                   (create for new case studies)
```

---

## 🆘 Troubleshooting

### "Password doesn't work"
- Clear browser cache (Cmd+Shift+R on Mac)
- Try entering: `password` (default)
- Verify you're in a normal browser window (not Private/Incognito)

### "My data disappeared"
- Check browser developer tools (F12 → Application → Local Storage)
- Look for key: `caseStudiesData`
- If not there, your browser cleared cache

### "HTML file doesn't look right"
- Make sure all required fields are filled:
  - Case Study ID
  - Title
  - Banner image path
  - At least one section (for long-form)
- Try generating again

### "Can't open /cms/index.html"
- Make sure you're using the correct file path
- Use this full path:
  ```
  /Users/seanreibling/Documents/Design/Personal/Website/seanreibling.github.io/cms/index.html
  ```

---

## 📚 Learn More

For detailed documentation, see:

- **README.md** - Full user guide with all features
- **SYSTEM_OVERVIEW.md** - Technical explanation of how it works

---

## ✨ What's Next?

Once you're comfortable with the CMS:

1. ✅ Create all your case studies (use existing HTML as reference)
2. ✅ Generate HTML files
3. ✅ Copy generated files to `/portfolio/` directory
4. ✅ Rename to match case study IDs
5. ✅ Test on live website
6. ✅ Consider deploying CMS to web at `/cms` for editing from anywhere
7. ✅ Change master password before web deployment

---

## 🎯 Pro Tips

1. **Start simple**: Create one test case study first
2. **Keep IDs consistent**: Use same ID as existing case study HTML files
3. **Use relative paths**: All image paths should start with `../assets/`
4. **Back up data**: Occasionally copy your case studies data to a text file
5. **Test locally first**: Always test generated HTML locally before uploading

---

**You're all set! Open `/cms/index.html` in your browser to get started.**
