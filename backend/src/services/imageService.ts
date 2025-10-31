import axios from 'axios';
import { GoogleGenerativeAI } from '@google/generative-ai';

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const GOOGLE_CSE_ID = process.env.GOOGLE_CSE_ID;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

interface ImageSearchResult {
  url: string;
  thumbnail: string;
  title: string;
  source: string;
  sourceUrl: string;
}

export async function searchGoogleImages(query: string, cultureName: string): Promise<ImageSearchResult | null> {
  if (!GOOGLE_API_KEY || !GOOGLE_CSE_ID) {
    console.warn('Google Custom Search not configured, using placeholder');
    return null;
  }

  try {
    // Search for high-quality, educational images
    const searchQuery = `${query} ${cultureName} indigenous canada educational`;
    const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
      params: {
        key: GOOGLE_API_KEY,
        cx: GOOGLE_CSE_ID,
        q: searchQuery,
        searchType: 'image',
        num: 5, // Get top 5 to filter for best quality
        imgSize: 'large',
        safe: 'active',
        rights: 'cc_publicdomain|cc_attribute|cc_sharealike', // Prefer open license images
      }
    });

    if (!response.data.items || response.data.items.length === 0) {
      console.warn(`No images found for: ${query}`);
      return null;
    }

    // Get the first good quality image
    const item = response.data.items[0];

    return {
      url: item.link,
      thumbnail: item.image.thumbnailLink,
      title: item.title,
      source: item.displayLink || 'Google Images',
      sourceUrl: item.image.contextLink || item.link
    };
  } catch (error) {
    console.error('Error fetching image:', error);
    return null;
  }
}

export async function describeImageWithAI(imageUrl: string, itemName: string, culture: string): Promise<string> {
  if (!GEMINI_API_KEY) {
    return 'AI description not available. Please configure GEMINI_API_KEY.';
  }

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Fetch the image data
    const imageResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' });
    const imageBase64 = Buffer.from(imageResponse.data).toString('base64');
    const mimeType = imageResponse.headers['content-type'] || 'image/jpeg';

    const prompt = `You are describing an image for an educational project about Indigenous Canadian cultures (First Nations, Inuit, and Métis).

This image is supposed to show: ${itemName} (${culture} culture)

Please provide:
1. A brief description of what you see in the image (2-3 sentences)
2. Confirm if this image accurately represents ${itemName}
3. Note any important cultural details visible in the image

Keep your response educational, respectful, and concise (4-5 sentences total).`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: imageBase64,
          mimeType: mimeType
        }
      }
    ]);

    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error describing image with AI:', error);
    return `This image represents ${itemName}, a significant ${culture} cultural item. (AI description unavailable)`;
  }
}
