/**
 * Mock Data Generator for Claude Artifacts
 * Generates realistic artifact data for development and testing
 */

const fs = require('fs').promises;

class MockDataGenerator {
  constructor() {
    this.artifactTypes = ['react', 'html', 'svg', 'mermaid', 'javascript'];
    this.categories = ['visualization', 'game', 'tool', 'art', 'education', 'productivity'];

    this.titleTemplates = {
      visualization: [
        'Interactive Data Visualization',
        'Real-time Chart Dashboard',
        '3D Graph Explorer',
        'Animated Statistics Display',
        'Dynamic Infographic Creator'
      ],
      game: [
        'Conway\'s Game of Life',
        'Snake Game',
        'Tetris Clone',
        'Memory Card Game',
        'Breakout Game'
      ],
      tool: [
        'JSON Formatter',
        'Color Palette Generator',
        'Markdown Preview',
        'Code Syntax Highlighter',
        'QR Code Generator'
      ],
      art: [
        'Generative Art Canvas',
        'CSS Animation Gallery',
        'SVG Pattern Creator',
        'Particle System',
        'Fractal Generator'
      ],
      education: [
        'Interactive Physics Simulator',
        'Math Equation Solver',
        'Periodic Table Explorer',
        'Language Learning Quiz',
        'Typing Speed Tester'
      ],
      productivity: [
        'Todo List Manager',
        'Pomodoro Timer',
        'Note Taking App',
        'Calendar Planner',
        'Expense Tracker'
      ]
    };

    this.descriptionTemplates = [
      'A beautiful and interactive application built with {type}',
      'An elegant solution for {category} needs using modern web technologies',
      'Feature-rich {category} tool with intuitive interface',
      'Minimalist yet powerful {category} application',
      'Fully responsive {category} interface with smooth animations'
    ];

    this.authors = [
      'CodeMaster', 'DevWizard', 'TechNinja', 'WebArtist', 'DataViz Pro',
      'ReactGuru', 'CSSMagician', 'JSExpert', 'UIDesigner', 'FullStackDev',
      'CreativeCoder', 'AIEnthusiast', 'OpenSourceHero', 'IndieHacker', 'DigitalNomad'
    ];
  }

  generateArtifactCode(type, title) {
    const codeTemplates = {
      react: `import React, { useState, useEffect } from 'react';

function ${this.camelCase(title)}() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setData(['Item 1', 'Item 2', 'Item 3']);
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app-container">
      <h1>${title}</h1>
      <div className="content">
        {data.map((item, index) => (
          <div key={index} className="item">{item}</div>
        ))}
      </div>
      <style>{\`
        .app-container {
          padding: 20px;
          font-family: system-ui, sans-serif;
        }
        .content {
          display: grid;
          gap: 10px;
          margin-top: 20px;
        }
        .item {
          padding: 15px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 8px;
          transition: transform 0.2s;
        }
        .item:hover {
          transform: translateY(-2px);
        }
      \`}</style>
    </div>
  );
}

export default ${this.camelCase(title)};`,

      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      margin: 0;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    h1 {
      color: #333;
      margin-bottom: 20px;
    }
    .feature {
      padding: 15px;
      margin: 10px 0;
      background: #f5f5f5;
      border-radius: 8px;
      transition: all 0.3s;
    }
    .feature:hover {
      background: #e0e0e0;
      transform: translateX(5px);
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>${title}</h1>
    <div class="feature">Interactive Feature 1</div>
    <div class="feature">Interactive Feature 2</div>
    <div class="feature">Interactive Feature 3</div>
  </div>
</body>
</html>`,

      svg: `<svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>

  <rect width="600" height="400" fill="url(#grad1)"/>

  <text x="300" y="200" font-family="Arial, sans-serif" font-size="36"
        fill="white" text-anchor="middle">${title}</text>

  <circle cx="150" cy="100" r="50" fill="rgba(255,255,255,0.3)">
    <animate attributeName="r" from="50" to="70" dur="2s" repeatCount="indefinite" />
  </circle>

  <circle cx="450" cy="300" r="40" fill="rgba(255,255,255,0.3)">
    <animate attributeName="r" from="40" to="60" dur="2.5s" repeatCount="indefinite" />
  </circle>
</svg>`,

      mermaid: `graph TB
    A[${title}] --> B{Decision}
    B -->|Yes| C[Success]
    B -->|No| D[Try Again]
    C --> E[Complete]
    D --> B

    style A fill:#667eea,color:#fff
    style C fill:#4CAF50,color:#fff
    style D fill:#f44336,color:#fff
    style E fill:#2196F3,color:#fff`,

      javascript: `// ${title}
class ${this.camelCase(title)} {
  constructor(options = {}) {
    this.options = options;
    this.data = [];
    this.initialize();
  }

  initialize() {
    console.log('Initializing ${title}...');
    this.loadData();
    this.setupEventListeners();
  }

  loadData() {
    // Simulate data loading
    this.data = Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      value: Math.random() * 100,
      label: \`Item \${i + 1}\`
    }));
  }

  setupEventListeners() {
    document.addEventListener('DOMContentLoaded', () => {
      this.render();
    });
  }

  render() {
    const container = document.getElementById('app');
    if (!container) return;

    const html = this.data.map(item => \`
      <div class="item" data-id="\${item.id}">
        <span>\${item.label}</span>
        <strong>\${item.value.toFixed(2)}</strong>
      </div>
    \`).join('');

    container.innerHTML = \`
      <h1>${title}</h1>
      <div class="items">\${html}</div>
    \`;
  }

  update(newData) {
    this.data = newData;
    this.render();
  }
}

// Initialize
const app = new ${this.camelCase(title)}();
export default app;`
    };

    return codeTemplates[type] || codeTemplates.html;
  }

  camelCase(str) {
    return str
      .replace(/[^a-zA-Z0-9]/g, ' ')
      .split(' ')
      .map((word, index) =>
        index === 0
          ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
          : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      )
      .join('');
  }

  generateArtifact(id) {
    const category = this.categories[Math.floor(Math.random() * this.categories.length)];
    const type = this.artifactTypes[Math.floor(Math.random() * this.artifactTypes.length)];
    const titles = this.titleTemplates[category];
    const title = titles[Math.floor(Math.random() * titles.length)];
    const author = this.authors[Math.floor(Math.random() * this.authors.length)];

    const description = this.descriptionTemplates[Math.floor(Math.random() * this.descriptionTemplates.length)]
      .replace('{type}', type)
      .replace('{category}', category);

    const rawCode = this.generateArtifactCode(type, title);

    // Generate realistic engagement metrics
    const basePopularity = Math.random();
    const likes = Math.floor(basePopularity * 5000) + 50;
    const comments = Math.floor(basePopularity * 500) + 5;
    const shares = Math.floor(basePopularity * 200) + 2;

    // Generate a random date within the last 6 months
    const now = new Date();
    const sixMonthsAgo = new Date(now.getTime() - (6 * 30 * 24 * 60 * 60 * 1000));
    const randomDate = new Date(sixMonthsAgo.getTime() + Math.random() * (now.getTime() - sixMonthsAgo.getTime()));

    return {
      id,
      title,
      description,
      author,
      likes,
      comments,
      shares,
      type,
      category,
      language: type === 'react' ? 'jsx' : type === 'mermaid' ? 'mermaid' : type === 'svg' ? 'svg' : 'javascript',
      content: rawCode.substring(0, 500) + '...', // Preview
      rawCode,
      codeLength: rawCode.length,
      hasCode: true,
      isRenderable: true,
      previewCode: rawCode.substring(0, 200) + '...',
      url: `https://claude.ai/public/artifacts/mock-${id}`,
      thumbnail: `/screenshots/mock-${id}.png`,
      createdAt: randomDate.toISOString(),
      isLiked: false,
      isBookmarked: false,
      tags: this.generateTags(category, type)
    };
  }

  generateTags(category, type) {
    const tagPool = {
      visualization: ['chart', 'graph', 'data', 'interactive', 'analytics'],
      game: ['fun', 'interactive', 'entertainment', 'puzzle', 'arcade'],
      tool: ['utility', 'helper', 'productivity', 'developer', 'formatter'],
      art: ['creative', 'design', 'visual', 'animation', 'generative'],
      education: ['learning', 'tutorial', 'educational', 'interactive', 'quiz'],
      productivity: ['workflow', 'efficiency', 'organize', 'manage', 'track']
    };

    const categoryTags = tagPool[category] || [];
    const numTags = Math.floor(Math.random() * 3) + 2; // 2-4 tags
    const selectedTags = [];

    for (let i = 0; i < numTags && i < categoryTags.length; i++) {
      const randomIndex = Math.floor(Math.random() * categoryTags.length);
      const tag = categoryTags[randomIndex];
      if (!selectedTags.includes(tag)) {
        selectedTags.push(tag);
      }
    }

    selectedTags.push(type);
    return selectedTags;
  }

  async generateMockData(count = 50) {
    console.log(`Generating ${count} mock artifacts...`);

    const artifacts = [];
    for (let i = 1; i <= count; i++) {
      artifacts.push(this.generateArtifact(i));
      if (i % 10 === 0) {
        console.log(`Generated ${i}/${count} artifacts...`);
      }
    }

    // Save to files
    await this.saveArtifacts(artifacts);

    console.log(`✅ Successfully generated ${count} mock artifacts!`);
    return artifacts;
  }

  async saveArtifacts(artifacts) {
    // Save complete dataset
    await fs.writeFile(
      'artifacts_database.json',
      JSON.stringify({
        scrapedAt: new Date().toISOString(),
        totalArtifacts: artifacts.length,
        artifacts
      }, null, 2)
    );

    // Save feed data (simplified for UI)
    await fs.writeFile(
      'feed_data.json',
      JSON.stringify(artifacts, null, 2)
    );

    // Copy to public directory for frontend
    try {
      await fs.mkdir('public', { recursive: true });
      await fs.writeFile(
        'public/feed_data.json',
        JSON.stringify(artifacts, null, 2)
      );
    } catch (error) {
      console.warn('Could not copy to public directory:', error.message);
    }

    console.log('✅ Data saved to:');
    console.log('   - artifacts_database.json');
    console.log('   - feed_data.json');
    console.log('   - public/feed_data.json');
  }
}

// CLI Usage
if (require.main === module) {
  const args = process.argv.slice(2);
  const count = parseInt(args[0]) || 50;

  const generator = new MockDataGenerator();
  generator.generateMockData(count)
    .then(() => {
      console.log('\n🎉 Mock data generation complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Error generating mock data:', error);
      process.exit(1);
    });
}

module.exports = MockDataGenerator;
