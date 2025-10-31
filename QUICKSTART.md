# Quick Start Guide

Get your Indigenous Canada Cultural Explorer running in 5 minutes!

## What You'll Get

- Real images automatically fetched from Google
- AI-generated descriptions of each image
- Educational Q&A powered by Gemini AI
- Beautiful, modern interface

## Prerequisites

- Node.js installed
- 10 minutes to set up Google APIs (one-time only)

## Step 1: Install Dependencies (2 minutes)

```bash
# Install all dependencies
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

## Step 2: Get API Keys (5-7 minutes)

You need 3 things from Google (all FREE):

### A) Gemini AI API Key
1. Go to https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy it

### B) Google Custom Search API Key
1. Go to https://console.cloud.google.com/
2. Enable "Custom Search API"
3. Create API credentials
4. Copy the API key

### C) Custom Search Engine ID
1. Go to https://programmablesearchengine.google.com/
2. Create new search engine
3. Select "Search the entire web"
4. Turn ON "Image search"
5. Copy the Search Engine ID

**Detailed instructions:** See [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md)

## Step 3: Configure Environment (1 minute)

```bash
cd backend
cp .env.example .env
# Edit .env and paste your 3 API keys
```

Your `.env` should look like:
```env
GEMINI_API_KEY=AIzaSy...your...key
GOOGLE_API_KEY=AIzaSy...your...key
GOOGLE_CSE_ID=a1b2c3d4e5...
PORT=3001
```

## Step 4: Run the Project (30 seconds)

```bash
# From project root
npm run dev
```

This starts both backend and frontend!

## Step 5: Use It!

1. Open http://localhost:5173
2. Click "Show Random Cultural Item"
3. Watch as it:
   - Searches Google for an image
   - AI analyzes the image
   - Displays with description
4. Ask questions using the Q&A feature

## What Makes This Special?

- **Real Images**: Not static files - actual Google search results
- **AI Vision**: Gemini AI actually "sees" and describes each image
- **Smart Search**: Filters for educational, safe, high-quality images
- **Cached**: Images cached so you don't waste API calls

## Free Tier Limits

- Gemini AI: 60 requests/minute (plenty!)
- Google Search: 100 searches/day
- Images are cached per server session

## Troubleshooting

### "Image not available"
→ Check your `GOOGLE_API_KEY` and `GOOGLE_CSE_ID` in `.env`

### "AI description unavailable"
→ Check your `GEMINI_API_KEY` in `.env`

### Backend won't start
→ Make sure you're in the right directory and `.env` exists

## Next Steps

- Read [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md) for detailed API setup
- Read [README.md](README.md) for full documentation
- Check [SETUP.md](SETUP.md) for detailed setup walkthrough

## Need Help?

The project includes 4 documentation files:
1. **QUICKSTART.md** (you are here) - Get running fast
2. **API_SETUP_GUIDE.md** - Detailed API configuration
3. **SETUP.md** - Original setup guide
4. **README.md** - Complete documentation

Happy exploring! 🎓
