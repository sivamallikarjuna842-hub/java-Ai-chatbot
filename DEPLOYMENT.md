# Deployment Guide

Complete guide for deploying the Support Hub application to various cloud platforms.

## Quick Start

### Prerequisites
- Node.js 18+ installed
- OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Account on your chosen cloud platform

### Local Testing
```bash
npm install
npm run build
npm run preview
```

Visit `http://localhost:5173` and configure your API key in Settings.

---

## Deployment Platforms

### 1. Vercel (Recommended for React Apps)

**Advantages:**
- Zero-config deployment
- Automatic deployments on git push
- Edge functions support
- Free tier available

**Steps:**

1. Push code to GitHub/GitLab/Bitbucket
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo>
git push -u origin main
```

2. Install Vercel CLI (optional)
```bash
npm i -g vercel
```

3. Deploy
```bash
vercel
```
Follow the prompts and deploy!

4. Configure environment (Vercel Dashboard)
   - No environment variables needed for client-side API key
   - Users configure in Settings tab

5. Production URL will be provided

**Performance Tips:**
- Vercel uses Edge Network for fast CDN delivery
- Automatic HTTPS
- No additional configuration needed

---

### 2. Netlify

**Advantages:**
- Simple git-based deployment
- Built-in form handling
- Redirects and rewrites support
- Free tier with good limits

**Steps:**

1. Push to GitHub
```bash
git push origin main
```

2. Connect to Netlify
   - Go to [https://netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your repository
   - Build settings are auto-detected

3. Configure Build Settings
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

4. Deploy
   - Netlify automatically builds on every push
   - Your site will be live at `<random-name>.netlify.app`

5. Custom Domain (Optional)
   - Domain settings → Add custom domain
   - Update DNS records as instructed

---

### 3. GitHub Pages

**Advantages:**
- Free hosting
- GitHub integration
- No external account needed

**Steps:**

1. Update `vite.config.ts` for GitHub Pages
```typescript
export default {
  base: '/support-hub/', // Replace with your repo name
  // ... rest of config
}
```

2. Build project
```bash
npm run build
```

3. Create GitHub Action (`.github/workflows/deploy.yml`)
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ['main']

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run build
      
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

4. Push to GitHub
```bash
git add .
git commit -m "Add GitHub Pages deployment"
git push origin main
```

Site will be available at `https://username.github.io/support-hub/`

---

### 4. AWS Amplify

**Advantages:**
- AWS ecosystem integration
- Automatic HTTPS
- Preview environments
- Cost-effective

**Steps:**

1. Install Amplify CLI
```bash
npm i -g @aws-amplify/cli
amplify configure
```

2. Initialize Amplify
```bash
amplify init
```
Choose React, Vite (if available), production profile

3. Add hosting
```bash
amplify add hosting
# Select "Hosting with Amplify Console"
# Choose manual deployment or git provider
```

4. Deploy
```bash
amplify publish
```

For git-based deployment:
- Connect GitHub repository in AWS Amplify Console
- Auto-deploy on push

---

### 5. Firebase Hosting

**Advantages:**
- Simple and fast
- Global CDN
- Zero-config HTTPS
- Real-time database ready

**Steps:**

1. Install Firebase CLI
```bash
npm i -g firebase-tools
```

2. Initialize Firebase
```bash
firebase login
firebase init hosting
```
- Choose "Use existing project" or create new
- Public directory: `dist`
- Configure as single-page app: `Yes`

3. Build and deploy
```bash
npm run build
firebase deploy
```

Your site will be at `https://<project-id>.web.app`

---

### 6. Docker (Self-Hosted / Kubernetes)

**For advanced deployments on your own server:**

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Runtime stage
FROM node:18-alpine
WORKDIR /app
RUN npm i -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  support-hub:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

**Deploy:**
```bash
docker build -t support-hub .
docker run -p 3000:3000 support-hub
```

---

## Environment Variables (Backend Integration)

If you extend this with a backend server:

**`.env.production`:**
```env
VITE_API_URL=https://api.example.com
VITE_OPENAI_API_KEY=sk-... (if backend-managed)
VITE_ENVIRONMENT=production
```

**Frontend (`.env`):**
```env
VITE_API_URL=http://localhost:3001
VITE_OPENAI_API_KEY=sk-...
```

---

## SSL/HTTPS Configuration

All recommended platforms provide free HTTPS:
- **Vercel**: Automatic
- **Netlify**: Automatic
- **GitHub Pages**: Automatic
- **AWS Amplify**: Automatic
- **Firebase**: Automatic

For self-hosted (Docker):
Use Nginx reverse proxy with Let's Encrypt:

```nginx
server {
    listen 443 ssl http2;
    server_name example.com;
    
    ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## Performance Monitoring

### Monitoring Tools
- **Vercel Analytics** - Built-in performance metrics
- **Netlify Analytics** - Traffic and performance data
- **Google Analytics** - Add to your site
- **Sentry** - Error tracking

Add Google Analytics to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## Scaling Recommendations

### Phase 1: MVP (Current)
- Deploy to Vercel/Netlify
- OpenAI API for LLM
- Browser LocalStorage for data
- **Cost**: Free tier

### Phase 2: Growth
- Add backend API (Node.js/Python)
- Database (PostgreSQL/MongoDB)
- Vector database (Pinecone/Weaviate)
- **Deployment**: AWS/DigitalOcean
- **Cost**: $10-50/month

### Phase 3: Scale
- Kubernetes cluster
- Caching layer (Redis)
- Message queue (RabbitMQ/Kafka)
- Custom model fine-tuning
- **Deployment**: AWS EKS / GKE
- **Cost**: $100+/month

---

## Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Key Not Working
- Verify key format (starts with `sk-`)
- Check OpenAI account has API access
- Ensure sufficient credits
- Check rate limits

### Slow Performance
- Check bundle size: `npm run build` (should be ~377KB gzipped)
- Use DevTools Network tab
- Monitor API response times
- Consider upgrading to GPT-4-turbo for faster responses

### CORS Issues
- Ensure using OpenAI API correctly (not calling from browser without proxy)
- If adding backend, enable CORS on backend
- Never expose API keys in frontend code

---

## Security Checklist

- ✅ API key stored in LocalStorage (not in code)
- ✅ HTTPS enabled on all platforms
- ✅ No sensitive data in Git history
- ✅ Environment variables for secrets (if backend)
- ✅ Input validation on all forms
- ✅ Error messages don't expose system details
- ✅ Rate limiting on API calls (implement in backend)
- ✅ Regular dependency updates: `npm audit fix`

---

## Monitoring and Maintenance

### Regular Tasks
```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update

# Check for outdated packages
npm outdated
```

### Continuous Deployment
Set up automatic deployments on every push:

**GitHub Actions Example:**
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Support & Docs

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Deployment](https://react.dev/learn/start-a-new-react-project#production-grade-react-frameworks)
- [Tailwind CSS Deployment](https://tailwindcss.com/docs/content-configuration)
- [OpenAI API Docs](https://platform.openai.com/docs)

Good luck with your deployment! 🚀
