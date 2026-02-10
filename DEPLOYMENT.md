# Deployment Guide - Cell Biology Chatbot

## 🚀 Deploying to Vercel

### Prerequisites
- GitHub account
- Vercel account (free tier is sufficient)
- Google Gemini API key

---

## Step 1: Prepare Your Repository

### 1.1 Initialize Git (if not already done)
```bash
cd cell-biology-chatbot
git init
git add .
git commit -m "Initial commit: Cell Biology Chatbot"
```

### 1.2 Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "New Repository"
3. Name it: `cell-biology-chatbot`
4. Don't initialize with README (we already have one)
5. Click "Create Repository"

### 1.3 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/cell-biology-chatbot.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy to Vercel

### 2.1 Sign Up / Log In to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in (use GitHub for easy integration)

### 2.2 Import Project
1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. Select `cell-biology-chatbot`

### 2.3 Configure Project
- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: `./` (default)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)

### 2.4 Add Environment Variables
**CRITICAL STEP:** Before deploying, add your Gemini API key:

1. In the Vercel project settings, find "Environment Variables"
2. Add the following:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: Your actual Gemini API key
   - **Environment**: Production, Preview, Development (select all)

3. Click "Add"

### 2.5 Deploy
1. Click "Deploy"
2. Wait 1-2 minutes for the build to complete
3. Your app will be live at: `https://your-project-name.vercel.app`

---

## Step 3: Test Your Deployment

### 3.1 Basic Functionality Test
1. Open your deployed URL
2. Check if the chat interface loads
3. Try asking: "What is a cell?"
4. Verify you get a response

### 3.2 Test Suggested Questions
- Click on each suggested question
- Verify responses are appropriate

### 3.3 Test Edge Cases
- Ask an out-of-scope question: "What is photosynthesis in detail?"
- Ask for a quiz: "Quiz me on cells"
- Test conversation context: Ask follow-up questions

---

## Step 4: Custom Domain (Optional)

### 4.1 Add Custom Domain
1. In Vercel project settings, go to "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions
4. Wait for DNS propagation (can take up to 48 hours)

---

## Troubleshooting

### Build Fails
**Error**: "Cannot find module '@google/generative-ai'"
- **Solution**: Ensure `package.json` includes the dependency
- Run `npm install` locally and commit `package-lock.json`

### API Key Error
**Error**: "API configuration error"
- **Solution**: Check that `GEMINI_API_KEY` is set in Vercel environment variables
- Redeploy after adding the key

### No Response from AI
**Error**: Messages send but no response
- **Solution**: Check Vercel function logs for errors
- Verify API key is valid and has quota remaining
- Check Gemini API dashboard for usage limits

### Build Timeout
**Error**: Build takes too long
- **Solution**: This is rare with Next.js, but check for:
  - Large dependencies
  - Infinite loops in build scripts
  - Contact Vercel support if persistent

---

## Environment Variables Reference

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `GEMINI_API_KEY` | Yes | Your Google Gemini API key | `AIza...` |

---

## Vercel CLI Deployment (Alternative)

### Install Vercel CLI
```bash
npm i -g vercel
```

### Login
```bash
vercel login
```

### Deploy
```bash
cd cell-biology-chatbot
vercel
```

### Set Environment Variable
```bash
vercel env add GEMINI_API_KEY
# Paste your API key when prompted
# Select: Production, Preview, Development
```

### Deploy to Production
```bash
vercel --prod
```

---

## Post-Deployment Checklist

- [ ] App loads successfully
- [ ] Chat interface is responsive
- [ ] AI responds to questions
- [ ] Suggested questions work
- [ ] Out-of-scope questions handled gracefully
- [ ] Mobile view works correctly
- [ ] No console errors in browser
- [ ] API key is secure (not exposed in client code)

---

## Monitoring & Maintenance

### Check Vercel Analytics
- Go to your project in Vercel
- Click "Analytics" to see:
  - Page views
  - Response times
  - Error rates

### Monitor API Usage
- Visit [Google AI Studio](https://makersuite.google.com/)
- Check your API quota and usage
- Free tier: 60 requests per minute

### Update Content
To update the knowledge base:
1. Edit `lib/knowledgeBase.ts`
2. Commit and push to GitHub
3. Vercel auto-deploys on push to main branch

---

## Cost Estimation

### Vercel (Free Tier)
- ✅ Unlimited deployments
- ✅ 100 GB bandwidth/month
- ✅ Serverless function executions

### Gemini API (Free Tier)
- ✅ 60 requests per minute
- ✅ 1,500 requests per day
- ✅ Sufficient for small to medium educational use

**Total Cost**: $0 for typical educational use! 🎉

---

## Next Steps

1. **Share the Link**: Give the URL to students
2. **Gather Feedback**: Ask users about their experience
3. **Monitor Usage**: Check analytics weekly
4. **Update Content**: Add more topics as needed
5. **Scale Up**: If usage grows, consider paid tiers

---

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Gemini API Docs**: [ai.google.dev](https://ai.google.dev)

---

**Congratulations! Your Cell Biology Chatbot is now live! 🎉🔬**
