import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { culturalItems, CulturalItem } from './data/culturalItems';
import { demoModeData } from './data/demoData';
import { artworks } from './data/artGalleryData';
import { searchGoogleImages, describeImageWithAI } from './services/imageService';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const ART_GALLERY_MODE = process.env.ART_GALLERY_MODE === 'true';
const DEMO_MODE = process.env.DEMO_MODE === 'true';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Determine which mode we're in
let currentMode = 'LIVE MODE';
if (ART_GALLERY_MODE) {
  currentMode = 'ART GALLERY MODE';
} else if (DEMO_MODE) {
  currentMode = 'DEMO MODE';
}

console.log(`🚀 Server starting in ${currentMode}`);
if (ART_GALLERY_MODE) {
  console.log('🎨 Displaying 24 real Indigenous Canadian artworks');
} else if (DEMO_MODE) {
  console.log('📝 Using pre-loaded images and AI descriptions (no API keys required)');
} else {
  console.log('🔑 Using Google Custom Search and Gemini AI APIs');
}

app.use(cors());
app.use(express.json());

// Serve static images
app.use('/images', express.static(path.join(__dirname, '../images')));

// In-memory cache for images (in production, use Redis or database)
const imageCache = new Map<number, CulturalItem>();

// Get a random cultural item with fetched image and AI description
app.get('/api/random-item', async (req: Request, res: Response) => {
  try {
    // ART GALLERY MODE: Return real artwork
    if (ART_GALLERY_MODE) {
      const randomIndex = Math.floor(Math.random() * artworks.length);
      const artwork = artworks[randomIndex];
      return res.json(artwork);
    }

    const randomIndex = Math.floor(Math.random() * culturalItems.length);

    // DEMO MODE: Return pre-loaded data
    if (DEMO_MODE) {
      const demoItem = demoModeData[randomIndex];
      return res.json(demoItem);
    }

    // LIVE MODE: Fetch from Google and analyze with AI
    const baseItem = culturalItems[randomIndex];

    // Check cache first
    if (imageCache.has(baseItem.id)) {
      return res.json(imageCache.get(baseItem.id));
    }

    // Fetch image from Google
    const imageResult = await searchGoogleImages(baseItem.searchQuery, baseItem.culture);

    let enrichedItem: CulturalItem = { ...baseItem };

    if (imageResult) {
      enrichedItem.imageUrl = imageResult.url;
      enrichedItem.imageSource = imageResult.source;
      enrichedItem.imageSourceUrl = imageResult.sourceUrl;

      // Get AI description of the image
      const aiCaption = await describeImageWithAI(
        imageResult.url,
        baseItem.name,
        baseItem.culture
      );
      enrichedItem.imageCaption = aiCaption;
    } else {
      // Fallback if no image found
      enrichedItem.imageUrl = `https://via.placeholder.com/800x600?text=${encodeURIComponent(baseItem.name)}`;
      enrichedItem.imageCaption = `Image for ${baseItem.name} not available. Please configure Google Custom Search API or enable DEMO_MODE.`;
      enrichedItem.imageSource = 'Placeholder';
      enrichedItem.imageSourceUrl = '';
    }

    // Cache the enriched item
    imageCache.set(baseItem.id, enrichedItem);

    res.json(enrichedItem);
  } catch (error) {
    console.error('Error fetching random item:', error);
    res.status(500).json({ error: 'Failed to fetch cultural item' });
  }
});

// Get all cultural items
app.get('/api/items', (req: Request, res: Response) => {
  res.json(culturalItems);
});

// Ask a question about a cultural item using Gemini
app.post('/api/ask-question', async (req: Request, res: Response) => {
  try {
    const { question, itemContext } = req.body;

    if (!question || !itemContext) {
      return res.status(400).json({
        error: 'Missing required fields: question or itemContext'
      });
    }

    // ART GALLERY MODE or DEMO MODE: Return helpful message
    if (ART_GALLERY_MODE || DEMO_MODE) {
      const modeName = ART_GALLERY_MODE ? 'ART GALLERY MODE' : 'DEMO MODE';
      const itemName = itemContext.name || itemContext.title || 'this item';
      return res.json({
        answer: `Q&A feature is available in LIVE MODE. To enable it:

1. Get a Gemini API key from https://makersuite.google.com/app/apikey
2. Add it to backend/.env as GEMINI_API_KEY=your_key
3. Set ART_GALLERY_MODE=false and DEMO_MODE=false in backend/.env
4. Restart the server

Currently in: ${modeName}
Your question was: "${question}"
About: ${itemName}

This feature uses Gemini AI to answer questions about Indigenous cultural items and artworks!`
      });
    }

    if (!GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'Gemini API key not configured. Please add GEMINI_API_KEY to your .env file or enable DEMO_MODE.'
      });
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `You are an educational assistant helping students learn about Indigenous Canadian cultures (First Nations, Inuit, and Métis).

Context about the cultural item being discussed:
Name: ${itemContext.name}
Culture: ${itemContext.culture}
Description: ${itemContext.description}
Significance: ${itemContext.significance}

Student's question: ${question}

Please provide an informative, respectful, and educational answer about this Indigenous cultural item. Keep your response concise but thorough.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text();

    res.json({ answer });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({
      error: 'Failed to get answer from Gemini API. Please check your API key.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
