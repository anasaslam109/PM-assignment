# Deployment Instructions

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Production Deployment

### Option 1: Vercel
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Option 3: GitHub Pages
```bash
npm run build
# Deploy build folder to gh-pages branch
```

## Environment Variables

Create `.env` file:
```
REACT_APP_NAME=PM Standards Platform
REACT_APP_VERSION=1.0.0
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Page load: < 3s
- Search: < 100ms
- Lighthouse score: 90+