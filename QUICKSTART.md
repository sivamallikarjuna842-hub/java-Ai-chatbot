# Quick Start Guide - Support Hub

Get up and running with Support Hub in 5 minutes!

## Step 1: Get Your API Key (2 minutes)

1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. ⚠️ **Keep this safe!** You won't see it again.

> **Don't have an OpenAI account?**
> - Sign up at [https://openai.com](https://openai.com)
> - Add payment method
> - Create API key

## Step 2: Configure the App (1 minute)

1. Open Support Hub in your browser
2. Click the **Settings** tab (⚙️ icon at top)
3. Paste your API key in "OpenAI API Key" field
4. Select a model:
   - **GPT-3.5 Turbo**: Fast & cheap (recommended for testing)
   - **GPT-4**: More accurate
   - **GPT-4 Turbo**: Latest & fastest
5. Click **Save Settings**

✅ You're ready to go!

## Step 3: Start Using Features (2 minutes)

### 💬 Chat with AI
1. Click **Support Chat** tab
2. Type a question (e.g., "How do I reset my password?")
3. Hit Enter or click Send
4. Wait for AI response

### 📚 Build Your FAQ
1. Click **FAQ Manager** tab
2. Enter a question and answer (or let AI generate it)
3. Select a category
4. Click **Add FAQ**
5. Search to find FAQs instantly

### 🎫 Generate Tickets
1. Click **Tickets** tab
2. Describe an issue
3. Click **Generate Ticket**
4. System auto-assigns priority & category
5. Download as CSV if needed

### 😊 Analyze Sentiment
1. Click **Sentiment** tab
2. Paste text to analyze
3. View sentiment (Positive/Negative/Neutral)
4. See confidence score
5. Track patterns over time

## Common Questions

**Q: Will this cost money?**
A: Only if you use OpenAI API. First $5 is free, then ~$0.01 per chat message.

**Q: Where is my data stored?**
A: Only in your browser (LocalStorage). We don't keep any data.

**Q: Can I use without API key?**
A: Yes! You'll get mock responses for testing.

**Q: How do I change language?**
A: Use the language dropdown in the header.

**Q: How do I export my FAQs?**
A: In FAQ Manager, FAQs are exported automatically via browser storage. Use your browser's storage export or manually copy.

**Q: Can multiple people use this?**
A: Yes, just share the URL. Each person needs their own API key in Settings.

## Troubleshooting

### "Invalid API key" error
- ✅ Check your key starts with `sk-`
- ✅ Paste the full key (no spaces)
- ✅ Verify it's from OpenAI (not other service)
- ✅ Check if key is active (visit OpenAI dashboard)

### Response times are slow
- ✅ Switch to GPT-3.5 Turbo (faster)
- ✅ Check internet connection
- ✅ OpenAI might be busy - wait a moment
- ✅ Lower max_tokens in Settings

### Features not working
- ✅ Refresh the page
- ✅ Clear browser cache
- ✅ Check if API key is configured
- ✅ Check browser console (F12) for errors

### Can't find my saved FAQs or tickets
- ✅ They're saved in browser storage
- ✅ Clear browser cache = lost data! ⚠️
- ✅ Open in same browser/device
- ✅ Try downloading data before clearing cache

## Tips & Tricks

### 💡 Pro Tips

1. **Better Chat Responses**
   - Be specific: "How do I add a payment method to my account?" (not "help")
   - Provide context: "After login, the app shows error 403"
   - Ask one question at a time

2. **Efficient FAQ Building**
   - Create FAQ for every common question
   - Use clear categories
   - Monitor "helpful" ratings
   - Update frequently asked questions

3. **Smart Ticket Creation**
   - Be descriptive in ticket description
   - Mention priority words (urgent, critical, ASAP)
   - Include error codes if applicable
   - System auto-detects priority based on content

4. **Sentiment Insights**
   - Run sentiment analysis on customer feedback
   - Identify trends (more negative recently?)
   - Act on negative sentiment quickly
   - Celebrate positive sentiment wins

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message in chat |
| `Shift + Enter` | New line in message |
| `Ctrl/Cmd + K` | Language selector (coming soon) |
| `F12` | Developer console |

### Browser Tips

- **Best Performance**: Chrome or Edge
- **Mobile**: Also works on mobile (optimized for desktop)
- **Offline**: FAQ viewing works offline (cached)
- **Multiple Tabs**: Each tab has separate conversation

## Next Steps

### Learn More
- 📖 [Full Features Documentation](FEATURES.md)
- 🚀 [Deployment Guide](DEPLOYMENT.md)
- 🔌 [API Integration Guide](API_INTEGRATION.md)
- 📚 [GitHub Repository](https://github.com/yourusername/support-hub)

### Advanced Setup
- Add email notifications
- Connect to Slack
- Set up vector search database
- Deploy to production
- Integrate with your website

### Get Help
- Check FEATURES.md for detailed docs
- Review example prompts in FAQs
- Check Settings for configuration options
- Look at browser console (F12) for errors

## Free Tier Limits

### OpenAI API (as of 2024)
- **Free Trial**: $5 credit for 3 months
- **No credit card**: Limited models available
- **Pay as you go**: ~$0.001 per 1K tokens
- **Rate limits**: 60 requests/minute (free tier)

### Cost Estimates
| Task | Cost |
|------|------|
| 1 support chat | ~$0.002-0.01 |
| Generate 1 FAQ | ~$0.01-0.05 |
| Analyze sentiment | ~$0.0005-0.002 |
| 100 chats/day | ~$1-3/month |

**💰 Pro Tip**: Use GPT-3.5 Turbo for cost savings!

## What's Included

✅ Multi-language support (6 languages)
✅ AI-powered support chat
✅ Automatic FAQ generation
✅ Ticket generation & tracking
✅ Sentiment analysis
✅ Browser-based storage
✅ No server required
✅ Free to self-host

## Ready to Deploy?

### Local Testing
```bash
npm install
npm run dev
# Open http://localhost:5173
```

### Production Deploy
```bash
npm run build
# Deploy the 'dist' folder to any host
# See DEPLOYMENT.md for detailed instructions
```

**Popular hosting options:**
1. **Vercel** (recommended) - Just push to GitHub
2. **Netlify** - Simple drag-and-drop
3. **GitHub Pages** - Free static hosting
4. **Firebase** - Google's hosting
5. **Your own server** - Full control

---

## Summary

✨ **You're all set!** You now have:
- ✅ AI-powered support chat
- ✅ FAQ management system
- ✅ Ticket generation
- ✅ Sentiment analysis
- ✅ Multi-language support
- ✅ Production-ready application

**Questions?** Check the documentation files or visit the Settings tab for help!

Happy supporting! 🎉
