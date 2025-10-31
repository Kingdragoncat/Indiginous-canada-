# Quick Setup Guide

## Step 1: Install Dependencies

Run these commands from the project root:

```bash
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

## Step 2: Configure Gemini API (Optional)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Get a free API key
3. In the `backend` directory, create a `.env` file:
   ```bash
   cd backend
   cp .env.example .env
   ```
4. Edit `.env` and add your key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

## Step 3: Add Images

1. Find or download 10 cultural item images
2. Place them in `backend/images/` directory
3. Required filenames:
   - `inukshuk.jpg`
   - `totem-pole.jpg`
   - `metis-sash.jpg`
   - `dreamcatcher.jpg`
   - `qulliq.jpg`
   - `medicine-wheel.jpg`
   - `metis-jigging.jpg`
   - `ulu-knife.jpg`
   - `wampum-belt.jpg`
   - `red-river-cart.jpg`

**Tip:** You can find public domain images on [Wikimedia Commons](https://commons.wikimedia.org)

## Step 4: Update Image Sources (Optional)

Edit `backend/src/data/culturalItems.ts` and update:
- `imageSource`: Where you got the image
- `imageSourceUrl`: Link to the source

Example:
```typescript
imageSource: 'Wikimedia Commons',
imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Example.jpg',
```

## Step 5: Run the Project

```bash
npm run dev
```

This starts both servers. Open http://localhost:5173 in your browser.

## You're Done!

- Click "Show Random Cultural Item" to see items
- If you added a Gemini API key, you can ask questions
- Images will show with captions and source links

## Need Help?

See the main [README.md](README.md) for detailed documentation and troubleshooting.
