# Demo Mode Guide

## What is Demo Mode?

Demo Mode allows you to run the Indigenous Canada Cultural Explorer **without any API keys**! It uses pre-loaded images from Wikimedia Commons and pre-written AI-style descriptions.

Perfect for:
- Testing the project quickly
- Running without internet for Google APIs
- Demonstrating the project without API setup
- Students who just want to see it work immediately

## Quick Start (30 seconds!)

1. **Make sure Demo Mode is enabled** (it is by default):
   ```bash
   # Check backend/.env
   DEMO_MODE=true
   ```

2. **Install and run**:
   ```bash
   npm install
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   npm run dev
   ```

3. **Open** http://localhost:5173

That's it! No API keys needed!

## Demo Mode vs Live Mode

### Demo Mode (DEMO_MODE=true)
- ✅ **No API keys required**
- ✅ Works offline (for Google APIs)
- ✅ Instant setup
- ✅ Pre-loaded Wikimedia images
- ✅ Pre-written educational descriptions
- ❌ Same images every time
- ❌ Q&A shows instruction message instead of working

### Live Mode (DEMO_MODE=false)
- ❌ Requires 3 API keys (free but setup needed)
- ❌ Needs internet for Google APIs
- ❌ 10-minute setup time
- ✅ **Fresh images from Google every time**
- ✅ **Real AI vision analysis**
- ✅ **Live Gemini AI Q&A**
- ✅ Unique descriptions for each image

## What You Get in Demo Mode

### 10 Pre-Loaded Cultural Items:
1. **Inukshuk** (Inuit) - Stone landmark
2. **Totem Pole** (First Nations) - Carved monument
3. **Métis Sash** (Métis) - Woven belt
4. **Dreamcatcher** (First Nations) - Sacred web
5. **Qulliq** (Inuit) - Oil lamp
6. **Medicine Wheel** (First Nations) - Stone formation
7. **Métis Jigging** (Métis) - Traditional dance
8. **Ulu Knife** (Inuit) - Curved blade
9. **Wampum Belt** (First Nations) - Shell bead belt
10. **Red River Cart** (Métis) - Wooden cart

### Each Item Includes:
- ✅ High-quality image from Wikimedia Commons
- ✅ AI-style description (pre-written, educational)
- ✅ Source attribution with links
- ✅ Cultural background information
- ✅ Historical significance

### Q&A Feature in Demo Mode:
When you try to ask a question in Demo Mode, you'll get instructions on how to enable Live Mode for the full AI experience.

## Switching to Live Mode

Ready for live Google images and real Gemini AI? Easy!

### Step 1: Get API Keys (10 minutes)
Follow [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md) to get:
- GEMINI_API_KEY
- GOOGLE_API_KEY
- GOOGLE_CSE_ID

### Step 2: Update .env
```bash
# Edit backend/.env
DEMO_MODE=false

GEMINI_API_KEY=your_actual_key_here
GOOGLE_API_KEY=your_actual_key_here
GOOGLE_CSE_ID=your_actual_id_here
```

### Step 3: Restart
```bash
# Stop the server (Ctrl+C)
# Start again
npm run dev
```

Now you'll get:
- Real-time image searches from Google
- Unique AI descriptions for each image
- Working Gemini AI Q&A feature

## Switching Back to Demo Mode

Want to go back to Demo Mode? Simple!

```bash
# Edit backend/.env
DEMO_MODE=true

# Restart the server
```

## Benefits of Demo Mode

### For Students:
- ✅ Get started in under 1 minute
- ✅ No account creation needed
- ✅ No credit card required
- ✅ Works perfectly for class presentations

### For Teachers:
- ✅ Easy classroom setup
- ✅ No API quota concerns
- ✅ Consistent results for all students
- ✅ Safe, curated content

### For Development:
- ✅ Test without API calls
- ✅ No API quota usage
- ✅ Faster development
- ✅ Offline-friendly

## Image Sources

All Demo Mode images are from **Wikimedia Commons** with proper attribution:
- Public domain or Creative Commons licensed
- Educational use allowed
- Culturally appropriate
- High quality

Each image includes:
- Direct link to source
- Proper attribution
- Original image location

## Educational Value

Demo Mode descriptions are:
- ✅ Researched and educational
- ✅ Culturally respectful
- ✅ Age-appropriate
- ✅ Historically accurate
- ✅ Similar to what AI would generate

## Limitations

### Demo Mode Does NOT:
- Fetch new images from Google
- Use real AI vision analysis
- Provide live Gemini AI Q&A
- Change images on refresh
- Use API quota

### These Features Require Live Mode

## Troubleshooting

### "Images not loading"
- Check your internet connection
- Demo Mode images come from Wikimedia (requires internet)

### "Q&A not working"
- This is expected in Demo Mode
- Follow the instructions to enable Live Mode
- Or just enjoy the pre-loaded content!

### "Server won't start"
- Make sure all dependencies installed: `npm install`
- Check that `.env` file exists in backend/
- Verify DEMO_MODE=true is set

## Best of Both Worlds

You can:
1. **Start with Demo Mode** - Get familiar with the project
2. **Switch to Live Mode** - Experience real AI features
3. **Switch back anytime** - No data loss

Both modes work perfectly for your Canadian history class project!

## Questions?

- **Demo Mode issues**: Check this guide
- **Want Live Mode**: See [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md)
- **Quick start**: See [QUICKSTART.md](QUICKSTART.md)
- **Full docs**: See [README.md](README.md)

---

**TL;DR**: Demo Mode = No API keys needed, works immediately, perfect for students! 🎓
