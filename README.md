# Indigenous Canada Cultural Explorer

An educational web application showcasing the rich cultural heritage of First Nations, Inuit, and Métis peoples of Canada. This project helps students learn about Indigenous cultural items through interactive displays and AI-powered Q&A.

## Features

- **Dynamic Image Fetching**: Real images automatically pulled from Google for each cultural item
- **AI Image Descriptions**: Gemini AI analyzes and describes each image for educational context
- **Random Cultural Items**: Discover 10 different cultural items from First Nations, Inuit, and Métis cultures
- **Detailed Information**: Learn about each item's description and cultural significance
- **AI-Powered Q&A**: Ask questions about cultural items using Google's Gemini API
- **Clean, Modern UI**: Responsive design with smooth animations and intuitive navigation
- **Educational Focus**: Perfect for Canadian history class projects

## Cultural Items Included

The project includes information about:
- Inukshuk (Inuit)
- Totem Pole (First Nations)
- Métis Sash (Métis)
- Dreamcatcher (First Nations)
- Qulliq/Kudlik (Inuit)
- Medicine Wheel (First Nations)
- Métis Jigging (Métis)
- Ulu Knife (Inuit)
- Wampum Belt (First Nations)
- Red River Cart (Métis)

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite (for fast development)
- Modern CSS with animations

### Backend
- Node.js
- Express
- TypeScript
- Google Generative AI (Gemini API with Vision)
- Google Custom Search API
- Axios for HTTP requests

## Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)
- **Required:** Google Gemini API key (free from [Google AI Studio](https://makersuite.google.com/app/apikey))
- **Required:** Google Custom Search API key and Search Engine ID (see [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md))

## Installation

1. **Install root dependencies**:
   ```bash
   npm install
   ```

2. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   cd ..
   ```

3. **Install frontend dependencies**:
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Configure APIs (REQUIRED)**:

   **Quick Setup:**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env and add your API keys
   ```

   **You need THREE API keys:**
   1. **GEMINI_API_KEY** - For AI descriptions and Q&A
   2. **GOOGLE_API_KEY** - For Custom Search API
   3. **GOOGLE_CSE_ID** - Your Custom Search Engine ID

   **Full setup instructions:** See [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md) for detailed step-by-step instructions on getting all API keys.

## Running the Application

### Option 1: Run Both Servers Together (Recommended)

From the root directory:
```bash
npm run dev
```

This will start both the backend server (port 3001) and frontend development server (port 5173).

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Using the Application

1. **Open your browser** to `http://localhost:5173`

2. **Explore Cultural Items**:
   - Click "Show Random Cultural Item" button
   - The backend will:
     - Search Google for a relevant image
     - Analyze the image with Gemini AI Vision
     - Generate an educational description
   - View the image with AI-generated description
   - See the image source and link
   - Read detailed cultural information

3. **Ask Questions**:
   - Type a question about the displayed item in the input field
   - Press Enter or click "Ask"
   - Get educational answers powered by Gemini AI
   - Ask follow-up questions to learn more

4. **How It Works**:
   - Each click fetches a NEW image from Google
   - Gemini AI analyzes the actual image content
   - AI verifies the image matches the cultural item
   - Descriptions are unique to each image found

## Project Structure

```
indigenous-canada-project/
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── culturalItems.ts    # Database with search queries
│   │   ├── services/
│   │   │   └── imageService.ts     # Google search & AI analysis
│   │   └── index.ts                # Express server & API routes
│   ├── .env.example               # Example environment variables
│   ├── .env                        # Your API keys (create this)
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx                 # Main React component
│   │   ├── App.css                 # Application styles
│   │   ├── main.tsx                # React entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   └── tsconfig.json
├── API_SETUP_GUIDE.md              # Detailed API setup instructions
├── .gitignore
└── README.md
```

## API Endpoints

### Backend API (http://localhost:3001)

- `GET /api/random-item` - Get random item with Google-fetched image and AI description
- `GET /api/items` - Get all cultural items (without images)
- `POST /api/ask-question` - Ask a question about a cultural item with Gemini AI

## Building for Production

### Build Backend:
```bash
cd backend
npm run build
```

### Build Frontend:
```bash
cd frontend
npm run build
```

The frontend build will be in `frontend/dist/` and can be served by any static file server.

## Educational Use

This project is designed for educational purposes, specifically for Canadian history classes. It aims to:
- Increase awareness of Indigenous cultures
- Promote understanding of cultural significance
- Provide interactive learning experiences
- Encourage respectful inquiry and education

## Notes

- All images are sourced from Wikimedia Commons
- Cultural information is presented respectfully and educationally
- The AI Q&A feature provides additional context and answers student questions
- The project includes representation from all three major Indigenous groups in Canada

## Troubleshooting

**Backend won't start:**
- Make sure port 3001 is not in use
- Check that all dependencies are installed: `cd backend && npm install`
- Verify the `.env` file is in the `backend` directory (optional for running without Q&A)

**Frontend won't connect to backend:**
- Ensure the backend is running on port 3001
- Check browser console for CORS errors

**Images not displaying:**
- Make sure image files are in the `backend/images/` directory
- Check that image filenames match those specified in `culturalItems.ts`
- Verify the backend is serving static files correctly

**Gemini API questions not working:**
- Verify the `.env` file exists in the `backend` directory
- Check that `GEMINI_API_KEY` is set correctly in `.env`
- Ensure your API key is valid from [Google AI Studio](https://makersuite.google.com/app/apikey)
- Check your internet connection
- Ensure you have quota remaining on your Gemini API account

**Using placeholder images:**
- If you don't have images yet, the app will show placeholder images
- Add your own images to `backend/images/` to replace placeholders
- Update `imageSource` and `imageSourceUrl` in `culturalItems.ts` for proper attribution

## License

This project is for educational purposes. Please respect Indigenous cultures and use this resource responsibly.

## Credits

Created for Canadian History class project.
Cultural information is compiled from publicly available educational resources.
Images from Wikimedia Commons.
