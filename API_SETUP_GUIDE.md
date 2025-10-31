# API Setup Guide

This project uses Google's APIs to fetch real images and generate AI descriptions. Follow these steps to set everything up.

## Required APIs

1. **Gemini AI API** - For AI-generated descriptions and Q&A
2. **Google Custom Search API** - For finding cultural item images
3. **Custom Search Engine (CSE)** - For image search configuration

## Step 1: Get Gemini AI API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key
4. Save it for later (you'll add it to `.env`)

## Step 2: Set Up Google Custom Search

### 2.1 Enable Custom Search API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Go to "APIs & Services" > "Enable APIs and Services"
4. Search for "Custom Search API"
5. Click "Enable"

### 2.2 Create API Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy your API key
4. (Optional) Click "Restrict Key" and limit to "Custom Search API"

### 2.3 Create Custom Search Engine

1. Go to [Programmable Search Engine](https://programmablesearchengine.google.com/)
2. Click "Add" or "Create"
3. Configure your search engine:
   - **Sites to search**: Select "Search the entire web"
   - **Name**: "Indigenous Canada Cultural Images"
   - **Language**: English
4. Click "Create"
5. On the next page, click "Customize"
6. Go to "Setup" > "Basic"
7. Turn ON "Image search"
8. Turn ON "SafeSearch"
9. Copy your **Search engine ID** (it looks like: `a1b2c3d4e5f6g7h8i`)

## Step 3: Configure Environment Variables

1. Open `backend/.env` file
2. Add your API keys:

```env
# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Google Custom Search API Configuration
GOOGLE_API_KEY=your_google_api_key_here
GOOGLE_CSE_ID=your_search_engine_id_here

# Server Configuration
PORT=3001
```

## Step 4: Test Your Setup

1. Make sure all dependencies are installed:
   ```bash
   cd backend
   npm install
   ```

2. Start the backend server:
   ```bash
   npm run dev
   ```

3. In another terminal, start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

4. Open http://localhost:5173 in your browser
5. Click "Show Random Cultural Item"
6. You should see:
   - A real image from Google
   - An AI-generated description of the image
   - The image source link

## How It Works

1. **User clicks button** → Backend selects random cultural item
2. **Google Custom Search API** → Searches for relevant images
3. **Image Quality Check** → Filters for large, safe, educational images
4. **Gemini AI Vision** → Analyzes the image and generates description
5. **Frontend Display** → Shows image with AI description and source

## API Quotas & Limits

### Gemini AI API (Free Tier)
- 60 requests per minute
- Generous free quota for educational use

### Google Custom Search API (Free Tier)
- 100 searches per day
- If you need more, you can upgrade

### Tips to Stay Within Limits
- Images are cached in memory
- Each cultural item only fetches once per server session
- Restart server to fetch new images

## Troubleshooting

### "Image for X not available. Please configure Google Custom Search API"
- Make sure `GOOGLE_API_KEY` and `GOOGLE_CSE_ID` are set in `.env`
- Verify your Custom Search Engine has "Image search" enabled
- Check your API key has Custom Search API enabled

### "Gemini API key not configured"
- Make sure `GEMINI_API_KEY` is set in `.env`
- Verify your API key is valid at [Google AI Studio](https://makersuite.google.com/app/apikey)

### Images are loading but descriptions say "AI description unavailable"
- Check that Gemini AI API key is correct
- The image URL might be inaccessible for AI analysis
- Try clicking the button again for a different image

### "Failed to fetch cultural item"
- Make sure backend server is running on port 3001
- Check console for error messages
- Verify all environment variables are set

## Cost Information

**This project uses FREE tiers of Google APIs**

- Gemini AI: Free for educational/personal use
- Custom Search API: 100 free searches/day
- No credit card required for free tiers

## Privacy & Safety

- All image searches use SafeSearch (active)
- Images are filtered for educational content
- No personal data is collected or stored
- API keys are stored locally in `.env` (never committed to git)

## Need Help?

- [Gemini AI Documentation](https://ai.google.dev/docs)
- [Custom Search API Documentation](https://developers.google.com/custom-search/v1/overview)
- [Google Cloud Console](https://console.cloud.google.com/)
