# Claude Artifacts Platform - Usage Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd "From Manus/Build and Test Claude Artifacts Scraper"
npm install
```

Note: Puppeteer download might fail due to network issues. This is okay since we're using mock data.

### 2. Generate Mock Data
```bash
npm run generate:100
```

This creates 100 realistic Claude artifacts in:
- `feed_data.json`
- `artifacts_database.json`
- `public/feed_data.json`

### 3. Build the Application
```bash
npm run build
```

Builds the React application to `dist/` directory.

### 4. Run the Application

**Option A: Simple Preview**
```bash
npm run preview
```
Opens at `http://localhost:4173`

**Option B: Full API Server** (if Express is installed)
```bash
npm run server
```
Opens at `http://localhost:3001` with full API

## 📱 Using the Application

### Navigation

#### Mouse/Trackpad
- **Scroll Up/Down** - Navigate between artifacts
- **Click Dots** - Jump to specific artifact (right side)
- **Click Arrows** - Use bottom navigation controls

#### Touch (Mobile)
- **Swipe Up** - Next artifact
- **Swipe Down** - Previous artifact
- **Tap Dots** - Jump to artifact

#### Keyboard Shortcuts
- **↑ / k** - Previous artifact
- **↓ / j** - Next artifact
- **l** - Like/Unlike current artifact
- **b** - Bookmark/Unbookmark current artifact
- **t** - Toggle theme (dark/light)

### Search and Filters

#### Opening Filters
1. Click the "Filters" button below search bar
2. Filter panel slides down

#### Search
- Type in search box
- Searches: title, description, author, tags
- Real-time results

#### Category Filter
Available categories:
- All
- Visualization
- Game
- Tool
- Art
- Education
- Productivity

#### Type Filter
Available types:
- All
- React
- HTML
- SVG
- Mermaid
- JavaScript

#### Sort Options
- **Most Recent** - Newest first
- **Oldest** - Oldest first
- **Most Popular** - By likes
- **Most Comments** - By comment count
- **Title** - Alphabetical

#### Clear Filters
Click "Clear All Filters" button to reset

### Viewing Code

#### Show Code
1. Click "Show Code" button on any artifact
2. Code viewer appears at bottom

#### Code Actions
- **Copy** - Click copy icon (📋)
- **Download** - Click download icon (⬇️)
- **Expand** - Click maximize icon (⛶)
- **Minimize** - Click minimize icon when expanded

#### Full Screen Code
1. Click maximize icon
2. Code fills most of screen
3. Click minimize to return

### Interactions

#### Like
- Click heart icon
- Press 'l' on keyboard
- Counter updates instantly
- Saved to localStorage

#### Bookmark
- Click bookmark icon
- Press 'b' on keyboard
- Gold color when bookmarked
- Saved to localStorage

#### Share
- Click share icon
- Uses native share if available
- Falls back to copy URL

#### View Original
- Click "View Artifact" button
- Opens original on claude.ai

### Theme

#### Switch Theme
- Click sun/moon icon (top right)
- Press 't' on keyboard
- Preference saved automatically

#### Dark Theme
- Black backgrounds
- White text
- Optimized for night viewing

#### Light Theme
- White backgrounds
- Black text
- Better for bright environments

## 🔧 Advanced Usage

### Generating Different Amounts of Data

```bash
# Generate 50 artifacts
node mockDataGenerator.js 50

# Generate 200 artifacts
node mockDataGenerator.js 200

# Default (50)
npm run generate
```

### Using the API Server

#### Start Server
```bash
npm run server
```

#### API Endpoints

**Get All Artifacts**
```bash
curl http://localhost:3001/api/artifacts
```

**Get Artifact by ID**
```bash
curl http://localhost:3001/api/artifacts/1
```

**Search**
```bash
curl "http://localhost:3001/api/search?q=game"
```

**Get Statistics**
```bash
curl http://localhost:3001/api/stats
```

**Get Categories**
```bash
curl http://localhost:3001/api/categories
```

**Get Types**
```bash
curl http://localhost:3001/api/types
```

**Filter Artifacts**
```bash
curl "http://localhost:3001/api/artifacts?category=game&type=react&sortBy=popular"
```

**Pagination**
```bash
curl "http://localhost:3001/api/artifacts?limit=10&offset=0"
```

**Reload Data**
```bash
curl -X POST http://localhost:3001/api/reload
```

**Health Check**
```bash
curl http://localhost:3001/api/health
```

### Development Mode

#### Frontend Development
```bash
npm run dev
```
- Hot reload enabled
- Runs on `http://localhost:5173`
- Instant updates on save

#### Server Development (with nodemon)
```bash
# Install nodemon first
npm install -g nodemon

# Then run
npm run server:dev
```

### Customization

#### Change Number of Mock Artifacts
Edit the npm script:
```json
{
  "scripts": {
    "generate:custom": "node mockDataGenerator.js 500"
  }
}
```

#### Customize Artifact Categories
Edit `mockDataGenerator.js`:
```javascript
this.categories = [
  'your-category', // Add here
  'visualization',
  // ...
];
```

#### Customize UI Colors
Edit `src/EnhancedApp.css`:
```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
}
```

#### Add New Keyboard Shortcuts
Edit `src/EnhancedApp.jsx`:
```javascript
case 'your-key':
  // Your action
  break;
```

## 📊 Data Structure

### Artifact Object
```json
{
  "id": 1,
  "title": "Interactive Solar System",
  "description": "A beautiful 3D solar system simulation",
  "author": "CodeMaster",
  "likes": 1247,
  "comments": 89,
  "shares": 34,
  "type": "react",
  "category": "visualization",
  "language": "jsx",
  "content": "...",
  "rawCode": "import React...",
  "codeLength": 1234,
  "hasCode": true,
  "isRenderable": true,
  "previewCode": "import React...",
  "url": "https://claude.ai/public/artifacts/...",
  "thumbnail": "screenshots/...",
  "createdAt": "2024-01-01T00:00:00Z",
  "isLiked": false,
  "isBookmarked": false,
  "tags": ["chart", "data", "interactive"]
}
```

### localStorage Keys

The app stores preferences in localStorage:

```javascript
// Theme
'claude_artifacts_theme': 'dark' | 'light'

// Liked artifacts (array of IDs)
'claude_artifacts_liked': [1, 5, 12, ...]

// Bookmarked artifacts (array of IDs)
'claude_artifacts_bookmarked': [2, 8, 15, ...]

// Filter preferences
'claude_artifacts_filters': {
  search: '',
  category: 'all',
  type: 'all',
  sortBy: 'recent'
}

// Layout preference
'claude_artifacts_layout': 'tiktok' | 'grid'

// Last viewed index
'claude_artifacts_last_viewed': 5
```

## 🐛 Troubleshooting

### Build Fails

**Error: Cannot find module**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

**Error: Puppeteer download failed**
```bash
# Skip puppeteer download
export PUPPETEER_SKIP_DOWNLOAD=true
npm install
```

### No Artifacts Showing

**Check feed_data.json exists**
```bash
ls feed_data.json public/feed_data.json
```

**If missing, regenerate**
```bash
npm run generate:100
```

### Filters Not Working

**Clear browser cache**
- Open DevTools (F12)
- Application tab
- Clear storage
- Refresh page

**Clear localStorage**
```javascript
// In browser console
localStorage.clear()
location.reload()
```

### Search Not Finding Results

**Check search syntax**
- Use simple terms
- Check spelling
- Try partial matches

**Clear filters**
- Click "Clear All Filters"
- Try search again

### Theme Not Saving

**Check localStorage**
```javascript
// In browser console
localStorage.getItem('claude_artifacts_theme')
```

**Manually set**
```javascript
localStorage.setItem('claude_artifacts_theme', 'dark')
location.reload()
```

## 🔒 Privacy

### Data Storage

All data is stored locally:
- **Artifacts**: JSON files on disk
- **Preferences**: Browser localStorage
- **No server storage**: Everything is client-side

### Network Requests

The app makes no external requests except:
- Loading feed_data.json
- Opening claude.ai links (when clicked)

### Tracking

Zero tracking:
- No analytics
- No cookies
- No telemetry
- No external scripts

## 📦 Deployment

### Static Hosting (Netlify, Vercel, etc.)

```bash
# Build
npm run build

# Deploy dist/ folder
# Upload to your hosting provider
```

### With API Server (VPS, Heroku, etc.)

```bash
# Build frontend
npm run build

# Install Express (if not installed)
npm install express cors

# Start server
npm run server
```

**Environment Variables:**
```bash
PORT=3001  # Server port
NODE_ENV=production
```

### Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "run", "server"]
```

Build and run:
```bash
docker build -t claude-artifacts .
docker run -p 3001:3001 claude-artifacts
```

## 🎯 Tips & Tricks

### Power User Tips

1. **Keyboard Navigation**
   - Use j/k instead of arrow keys (Vim-style)
   - Press 'l' rapidly to spam likes
   - Press 'b' to quick-save favorites

2. **Efficient Filtering**
   - Use search first to narrow down
   - Then apply category/type filters
   - Sort by relevant metric

3. **Code Viewing**
   - Use fullscreen for long code
   - Download code to save locally
   - Copy+paste into your editor

4. **Bookmarking Strategy**
   - Bookmark while browsing
   - Filter by bookmarked later
   - Export bookmarked list (future feature)

### Mobile Usage

1. **One-Handed Navigation**
   - Thumb swipe up/down
   - Tap dots for quick jump
   - Use bottom controls

2. **Save Battery**
   - Use light theme in sunlight
   - Use dark theme at night
   - Close when not in use

3. **Quick Actions**
   - Double-tap to like
   - Long-press to bookmark
   - Swipe to share

## 📚 FAQ

**Q: Can I scrape real Claude artifacts?**
A: The scraper is blocked by Cloudflare. Use mock data generator instead.

**Q: How do I add more artifacts?**
A: Run `node mockDataGenerator.js 200` for more.

**Q: Can I edit artifacts?**
A: Currently view-only. Edit `feed_data.json` manually if needed.

**Q: How do I export my likes?**
A: Check localStorage: `JSON.parse(localStorage.getItem('claude_artifacts_liked'))`

**Q: Can I import real artifacts?**
A: Yes! Format them matching the data structure and add to `feed_data.json`.

**Q: Is there a limit to artifacts?**
A: No hard limit. Performance tested up to 1000+ artifacts.

**Q: Can I contribute?**
A: Yes! See ENHANCEMENTS.md for contribution guidelines.

**Q: How do I reset everything?**
A: `localStorage.clear()` + regenerate mock data.

## 🎓 Learning Resources

### Understanding the Code

1. **React Basics**: `src/EnhancedApp.jsx`
2. **State Management**: `src/utils/storage.js`
3. **Filtering Logic**: `src/utils/filters.js`
4. **Styling**: `src/EnhancedApp.css`
5. **API**: `server.js`

### Extending Features

See `ENHANCEMENTS.md` section "Future Enhancements" for ideas.

## 📞 Support

For issues:
1. Check this guide
2. Check ENHANCEMENTS.md
3. Check console for errors (F12)
4. Clear cache and try again

---

**Enjoy browsing Claude Artifacts!** 🎉
