// HTML Generator - converts case study JSON to valid HTML pages

export class HTMLGenerator {
  constructor(caseStudyData) {
    this.data = caseStudyData;
  }

  generateFullHTML() {
    return `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Project - ${this.escapeHtml(this.data.title)}</title>
    <link rel="shortcut icon" type="image/png" href="https://seanreibling.github.io/assets/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="https://seanreibling.github.io/assets/webclip.png">
    <meta name="description" content="${this.escapeHtml(this.data.description)}">
    <meta name="theme-color" content="#000000">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Azeret+Mono:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../style.css">
    <link rel="stylesheet" href="../transitions.css">
    <link rel="stylesheet" href="../colours.css">
    <link rel="prefetch" href="/" as="document">
</head>
<body class="${this.data.settings.bodyClass || ''}">
    ${this.generateNav()}
    ${this.generateMain()}
    ${this.generateScripts()}
</body>
</html>`;
  }

  generateNav() {
    return `<nav id="nav" class="slide--down">
        <div class="nav__container">
            <div class="logo"><a href="/" id="wordmark" class="wordmark">Sean Reibling</a></div>
            <div class="nav__links" id="links">
                <a href="https://linkedin.com/in/seanreibling" target="_blank" class="heading link noudl">LinkedIn</a>
                <a href="https://www.dropbox.com/scl/fi/6a9fucg18dxef8984aiio/seanreibling_resume.pdf?rlkey=410a2v14mfnr71zdnj3cke84e&st=fd4fpjbh&dl=0" target="_blank" class="heading link noudl">Resume</a>
            </div>
            <div class="nav__close" id="close">
                <a href="/" class="close"><img src="../assets/icons/close.svg"></a>
            </div>
        </div>
    </nav>`;
  }

  generateMain() {
    return `<main id="swup" class="transition-fade">
        <section class="container">
            ${this.generateHeroSection()}
            ${this.generateContentSection()}
        </section>
    </main>
    <script src="../js/transitions.js"></script>
    <script src="../js/swup.umd.js"></script>
    <script>
        new Swup();
    </script>`;
  }

  generateHeroSection() {
    return `<section class="ps__hero">
        <div class="block is--hero">
            <img class="image banner" src="${this.data.heroBanner.imagePath}" alt="${this.escapeHtml(this.data.heroBanner.altText)}">
        </div>
        <div class="ptop--8">
            <h1 class="title is--light">${this.escapeHtml(this.data.title)}</h1>
            <h1 class="heading is--xlarge mtop--16">${this.escapeHtml(this.data.heroHeading)}</h1>
        </div>
        <div class="block is--text">
            <p>${this.escapeHtml(this.data.heroDescription).replace(/\n\n/g, '<br><br>')}</p>
            ${this.generateMetadataSection()}
        </div>
    </section>`;
  }

  generateMetadataSection() {
    const meta = this.data.metadata;
    if (!meta || Object.values(meta).every(v => !v || (Array.isArray(v) && v.length === 0))) {
      return '';
    }

    let html = '<div class="metadata">';
    
    if (meta.year) {
      html += `<h2 class="heading is--large">${meta.year}</h2>`;
    }
    
    if (meta.role) {
      html += `<div>
        <h3 class="title mbot--8">Role</h3>
        <h3 class="heading is--small">${this.escapeHtml(meta.role)}</h3>
      </div>`;
    }
    
    if (meta.timeline) {
      html += `<div>
        <h3 class="title mbot--8">Timeline</h3>
        <h3 class="heading is--small">${this.escapeHtml(meta.timeline)}</h3>
      </div>`;
    }
    
    if (meta.tools && meta.tools.length > 0) {
      html += `<div>
        <h3 class="title mbot--8">Tools</h3>
        <div class="metadata__list">
          ${meta.tools.map((tool, i) => `
            <h3 class="heading is--small">${this.escapeHtml(tool)}</h3>
            ${i < meta.tools.length - 1 ? '<div class="metadata__comma"><h3 class="heading is--small">,</h3></div>' : ''}
          `).join('')}
        </div>
      </div>`;
    }
    
    if (meta.disciplines && meta.disciplines.length > 0) {
      html += `<div>
        <h3 class="title mbot--8">Disciplines</h3>
        <div class="metadata__list">
          ${meta.disciplines.map((discipline, i) => `
            <h3 class="heading is--small">${this.escapeHtml(discipline)}</h3>
            ${i < meta.disciplines.length - 1 ? '<div class="metadata__comma"><h3 class="heading is--small">,</h3></div>' : ''}
          `).join('')}
        </div>
      </div>`;
    }
    
    if (meta.client) {
      html += `<div>
        <h3 class="title mbot--8">Client</h3>
        <h3 class="heading is--small">${this.escapeHtml(meta.client)}</h3>
      </div>`;
    }
    
    html += '</div>';
    return html;
  }

  generateContentSection() {
    if (this.data.caseStudyType === 'long-form') {
      return this.generateLongFormContent();
    } else {
      return this.generateVisualFirstContent();
    }
  }

  generateLongFormContent() {
    let html = '<section class="content case-study-content">';
    
    // Generate TOC (hidden by default, can be shown with CSS/JS)
    html += this.generateTableOfContents();
    
    // Generate sections
    if (this.data.sections && this.data.sections.length > 0) {
      html += this.data.sections.map(section => this.generateSection(section)).join('');
    }
    
    html += '</section>';
    return html;
  }

  generateTableOfContents() {
    if (!this.data.sections || this.data.sections.length === 0) return '';
    
    let html = '<nav class="case-study-toc" aria-label="Case study sections" hidden><ol>';
    
    this.data.sections.forEach(section => {
      html += `<li>
        <a href="#${section.id}">
          <span class="case-study-toc__number">${String(section.number).padStart(2, '0')}:</span>
          <span>${this.escapeHtml(section.title)}</span>
        </a>
      </li>`;
    });
    
    html += '</ol></nav>';
    return html;
  }

  generateSection(section) {
    let html = '';
    
    // Add section heading
    html += `<div class="block is--text">
      <h2 id="${section.id}" class="heading is--section-title case-study-section-heading">
        <span class="case-study-section-number">${String(section.number).padStart(2, '0')}:</span> ${this.escapeHtml(section.title)}
      </h2>`;
    
    // Add section content
    if (section.content && section.content.length > 0) {
      section.content.forEach(block => {
        html += this.generateContentBlock(block);
      });
    }
    
    html += '</div>';
    return html;
  }

  generateContentBlock(block) {
    switch (block.type) {
      case 'text':
        return this.generateTextBlock(block);
      case 'image':
        return this.generateImageBlock(block);
      case 'quote':
        return this.generateQuoteBlock(block);
      case 'metadata':
        return this.generateMetadataBlock(block);
      default:
        return '';
    }
  }

  generateTextBlock(block) {
    return `<div class="block is--text">
      <p>${block.content}</p>
    </div>`;
  }

  generateImageBlock(block) {
    const hasCaption = block.hasCaption && block.caption;
    const bgClass = block.backgroundColor ? ` ${block.backgroundColor}` : '';
    
    let html = `<div class="block has--caption">
      <div class="elem${bgClass}">
        <img class="image" src="${block.imagePath}" alt="${this.escapeHtml(block.altText)}">
      </div>
    </div>`;
    
    if (hasCaption) {
      html += `<div class="block is--text is--caption">
        <h3 class="title">${this.escapeHtml(block.caption)}</h3>
      </div>`;
    }
    
    return html;
  }

  generateQuoteBlock(block) {
    return `<div class="block is--quote">
      <h2 class="heading is--xlarge">${this.escapeHtml(block.content)}</h2>
    </div>`;
  }

  generateMetadataBlock(block) {
    if (!block.items || block.items.length === 0) return '';
    
    let html = '<div class="metadata">';
    block.items.forEach(item => {
      html += `<div>
        <h3 class="title mbot--8">${this.escapeHtml(item.key)}</h3>
        <h3 class="heading is--small">${this.escapeHtml(item.value)}</h3>
      </div>`;
    });
    html += '</div>';
    return html;
  }

  generateVisualFirstContent() {
    let html = '<section class="content case-study-content">';
    
    if (this.data.visualContent && this.data.visualContent.length > 0) {
      this.data.visualContent.forEach(block => {
        if (block.type === 'pull-quote') {
          html += `<div class="block is--quote">
            <h2 class="heading is--xlarge">${this.escapeHtml(block.content)}</h2>
          </div>`;
        } else if (block.type === 'image') {
          const bgClass = block.backgroundColor ? ` ${block.backgroundColor}` : '';
          html += `<div class="block has--caption">
            <div class="elem${bgClass}">
              <img class="image" src="${block.imagePath}" alt="${this.escapeHtml(block.altText)}">
            </div>
          </div>`;
        }
      });
    }
    
    html += '</section>';
    return html;
  }

  generateScripts() {
    return `<script src="../js/transitions.js"></script>
    <script src="../js/swup.umd.js"></script>
    <script>
      new Swup();
    </script>`;
  }

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Server-side version for Node.js
export class ServerHTMLGenerator {
  constructor(caseStudyData) {
    this.data = caseStudyData;
  }

  generateFullHTML() {
    return `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Project - ${this.escapeHtml(this.data.title)}</title>
    <link rel="shortcut icon" type="image/png" href="https://seanreibling.github.io/assets/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="https://seanreibling.github.io/assets/webclip.png">
    <meta name="description" content="${this.escapeHtml(this.data.description)}">
    <meta name="theme-color" content="#000000">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Azeret+Mono:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../style.css">
    <link rel="stylesheet" href="../transitions.css">
    <link rel="stylesheet" href="../colours.css">
    <link rel="prefetch" href="/" as="document">
</head>
<body class="${this.data.settings.bodyClass || ''}">
    <nav id="nav" class="slide--down">
        <div class="nav__container">
            <div class="logo"><a href="/" id="wordmark" class="wordmark">Sean Reibling</a></div>
            <div class="nav__links" id="links">
                <a href="https://linkedin.com/in/seanreibling" target="_blank" class="heading link noudl">LinkedIn</a>
                <a href="https://www.dropbox.com/scl/fi/6a9fucg18dxef8984aiio/seanreibling_resume.pdf?rlkey=410a2v14mfnr71zdnj3cke84e&st=fd4fpjbh&dl=0" target="_blank" class="heading link noudl">Resume</a>
            </div>
            <div class="nav__close" id="close">
                <a href="/" class="close"><img src="../assets/icons/close.svg"></a>
            </div>
        </div>
    </nav>
    <main id="swup" class="transition-fade">
        <section class="container">
            ${this.generateHeroSection()}
            ${this.generateContentSection()}
        </section>
    </main>
    <script src="../js/transitions.js"><\/script>
    <script src="../js/swup.umd.js"><\/script>
    <script>
        new Swup();
    <\/script>
</body>
</html>`;
  }

  generateHeroSection() {
    return `<section class="ps__hero">
        <div class="block is--hero">
            <img class="image banner" src="${this.data.heroBanner.imagePath}" alt="${this.escapeHtml(this.data.heroBanner.altText)}">
        </div>
        <div class="ptop--8">
            <h1 class="title is--light">${this.escapeHtml(this.data.title)}</h1>
            <h1 class="heading is--xlarge mtop--16">${this.escapeHtml(this.data.heroHeading)}</h1>
        </div>
        <div class="block is--text">
            <p>${this.escapeHtml(this.data.heroDescription).replace(/\n\n/g, '<br><br>')}</p>
            ${this.generateMetadataSection()}
        </div>
    </section>`;
  }

  generateMetadataSection() {
    const meta = this.data.metadata;
    if (!meta || Object.values(meta).every(v => !v || (Array.isArray(v) && v.length === 0))) {
      return '';
    }

    let html = '<div class="metadata">';
    
    if (meta.year) {
      html += `<h2 class="heading is--large">${meta.year}</h2>`;
    }
    
    if (meta.role) {
      html += `<div>
        <h3 class="title mbot--8">Role</h3>
        <h3 class="heading is--small">${this.escapeHtml(meta.role)}</h3>
      </div>`;
    }
    
    if (meta.timeline) {
      html += `<div>
        <h3 class="title mbot--8">Timeline</h3>
        <h3 class="heading is--small">${this.escapeHtml(meta.timeline)}</h3>
      </div>`;
    }
    
    if (meta.tools && meta.tools.length > 0) {
      html += `<div>
        <h3 class="title mbot--8">Tools</h3>
        <div class="metadata__list">
          ${meta.tools.map((tool, i) => `
            <h3 class="heading is--small">${this.escapeHtml(tool)}</h3>
            ${i < meta.tools.length - 1 ? '<div class="metadata__comma"><h3 class="heading is--small">,</h3></div>' : ''}
          `).join('')}
        </div>
      </div>`;
    }
    
    if (meta.disciplines && meta.disciplines.length > 0) {
      html += `<div>
        <h3 class="title mbot--8">Disciplines</h3>
        <div class="metadata__list">
          ${meta.disciplines.map((discipline, i) => `
            <h3 class="heading is--small">${this.escapeHtml(discipline)}</h3>
            ${i < meta.disciplines.length - 1 ? '<div class="metadata__comma"><h3 class="heading is--small">,</h3></div>' : ''}
          `).join('')}
        </div>
      </div>`;
    }
    
    if (meta.client) {
      html += `<div>
        <h3 class="title mbot--8">Client</h3>
        <h3 class="heading is--small">${this.escapeHtml(meta.client)}</h3>
      </div>`;
    }
    
    html += '</div>';
    return html;
  }

  generateContentSection() {
    if (this.data.caseStudyType === 'long-form') {
      return this.generateLongFormContent();
    } else {
      return this.generateVisualFirstContent();
    }
  }

  generateLongFormContent() {
    let html = '<section class="content case-study-content">';
    
    html += this.generateTableOfContents();
    
    if (this.data.sections && this.data.sections.length > 0) {
      html += this.data.sections.map(section => this.generateSection(section)).join('');
    }
    
    html += '</section>';
    return html;
  }

  generateTableOfContents() {
    if (!this.data.sections || this.data.sections.length === 0) return '';
    
    let html = '<nav class="case-study-toc" aria-label="Case study sections" hidden><ol>';
    
    this.data.sections.forEach(section => {
      html += `<li>
        <a href="#${section.id}">
          <span class="case-study-toc__number">${String(section.number).padStart(2, '0')}:</span>
          <span>${this.escapeHtml(section.title)}</span>
        </a>
      </li>`;
    });
    
    html += '</ol></nav>';
    return html;
  }

  generateSection(section) {
    let html = '';
    
    html += `<div class="block is--text">
      <h2 id="${section.id}" class="heading is--section-title case-study-section-heading">
        <span class="case-study-section-number">${String(section.number).padStart(2, '0')}:</span> ${this.escapeHtml(section.title)}
      </h2>`;
    
    if (section.content && section.content.length > 0) {
      section.content.forEach(block => {
        html += this.generateContentBlock(block);
      });
    }
    
    html += '</div>';
    return html;
  }

  generateContentBlock(block) {
    switch (block.type) {
      case 'text':
        return this.generateTextBlock(block);
      case 'image':
        return this.generateImageBlock(block);
      case 'quote':
        return this.generateQuoteBlock(block);
      case 'metadata':
        return this.generateMetadataBlock(block);
      default:
        return '';
    }
  }

  generateTextBlock(block) {
    return `<div class="block is--text">
      <p>${block.content}</p>
    </div>`;
  }

  generateImageBlock(block) {
    const hasCaption = block.hasCaption && block.caption;
    const bgClass = block.backgroundColor ? ` ${block.backgroundColor}` : '';
    
    let html = `<div class="block has--caption">
      <div class="elem${bgClass}">
        <img class="image" src="${block.imagePath}" alt="${this.escapeHtml(block.altText)}">
      </div>
    </div>`;
    
    if (hasCaption) {
      html += `<div class="block is--text is--caption">
        <h3 class="title">${this.escapeHtml(block.caption)}</h3>
      </div>`;
    }
    
    return html;
  }

  generateQuoteBlock(block) {
    return `<div class="block is--quote">
      <h2 class="heading is--xlarge">${this.escapeHtml(block.content)}</h2>
    </div>`;
  }

  generateMetadataBlock(block) {
    if (!block.items || block.items.length === 0) return '';
    
    let html = '<div class="metadata">';
    block.items.forEach(item => {
      html += `<div>
        <h3 class="title mbot--8">${this.escapeHtml(item.key)}</h3>
        <h3 class="heading is--small">${this.escapeHtml(item.value)}</h3>
      </div>`;
    });
    html += '</div>';
    return html;
  }

  generateVisualFirstContent() {
    let html = '<section class="content case-study-content">';
    
    if (this.data.visualContent && this.data.visualContent.length > 0) {
      this.data.visualContent.forEach(block => {
        if (block.type === 'pull-quote') {
          html += `<div class="block is--quote">
            <h2 class="heading is--xlarge">${this.escapeHtml(block.content)}</h2>
          </div>`;
        } else if (block.type === 'image') {
          const bgClass = block.backgroundColor ? ` ${block.backgroundColor}` : '';
          html += `<div class="block has--caption">
            <div class="elem${bgClass}">
              <img class="image" src="${block.imagePath}" alt="${this.escapeHtml(block.altText)}">
            </div>
          </div>`;
        }
      });
    }
    
    html += '</section>';
    return html;
  }

  escapeHtml(text) {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
