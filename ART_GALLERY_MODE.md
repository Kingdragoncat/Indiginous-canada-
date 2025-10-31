# Art Gallery Mode 🎨

## What is Art Gallery Mode?

Art Gallery Mode showcases **24 real Indigenous Canadian artworks** by famous artists! This mode uses data from your `indigenous_art_samples.zip` file featuring actual artwork descriptions and links to view the real pieces.

Perfect for Canadian history class presentations!

## Featured Artists

### Inuit Artists
- **Kenojuak Ashevak** - 8 works (prints, lithographs)
- **Pitseolak Ashoona** - Dream of Motherhood
- **Annie Pootoogook** - Talking on the Phone
- **Gilbert Hay** - Windbreak (stone carving)
- **Kiugak Ashoona** - Dancing Spirit (sculpture)
- **Agnes Nanogak Goose** - Aknak Natinikhiyok
- **Anirnik Oshuitoq** - Mother and Child
- **Eldred Allen** - Bird's Eye View (photography)

### First Nations Artists
- **Norval Morrisseau** - 2 works (Anishinaabe)
- **Bill Reid** - The Raven and the First Men (Haida)
- **Susan Point** - Guardian of the Salmon (Musqueam)
- **Jackson Beardy** - Snake Woman (Anishinaabe)
- **Alex Janvier** - 4 works (Dene)

### Métis Artists
- **Christi Belcourt** - The Wisdom of the Universe

## 24 Artworks Included

1. The Enchanted Owl (1960) - Kenojuak Ashevak
2. Androgyny (1983) - Norval Morrisseau
3. The Wisdom of the Universe (2014) - Christi Belcourt
4. Man Changing into Thunderbird (1977) - Norval Morrisseau
5. The Raven and the First Men (1978-1980) - Bill Reid
6. Dream of Motherhood (1969) - Pitseolak Ashoona
7. Talking on the Phone (2003) - Annie Pootoogook
8. Windbreak (1991) - Gilbert Hay
9. Dancing Spirit - Kiugak Ashoona
10. Aknak Natinikhiyok (1988) - Agnes Nanogak Goose
11. Guardian of the Salmon - Susan Point
12. Snake Woman - Jackson Beardy
13. Winter Ravens (2002) - Kenojuak Ashevak
14. Eternal Spirit (2011) - Kenojuak Ashevak
15. Tulugak (1979) - Kenojuak Ashevak
16. Two Ravens (1969) - Kenojuak Ashevak
17. Snappy Cold Spell (2023) - Alex Janvier
18. The Old One (2001) - Alex Janvier
19. Tribute to Beaver Hills (1976) - Alex Janvier
20. Yellow Liner (2001) - Alex Janvier
21. Birds from the Sea (1960) - Kenojuak Ashevak
22. Festive Owl (1970) - Kenojuak Ashevak
23. Mother and Child - Anirnik Oshuitoq
24. Bird's Eye View (2018-2019) - Eldred Allen

## Quick Start

### Enable Art Gallery Mode (Default)

Art Gallery Mode is already enabled by default!

```bash
# Check backend/.env
ART_GALLERY_MODE=true
DEMO_MODE=false
```

### Run the Project

```bash
# Install dependencies (if not done yet)
npm install && cd backend && npm install && cd .. && cd frontend && npm install && cd ..

# Start the server
npm run dev

# Open http://localhost:5173
```

## What You Get

### For Each Artwork:
- ✅ **Title** - Official artwork name
- ✅ **Artist** - Creator's name
- ✅ **Culture** - Inuit, First Nations, or Métis
- ✅ **Year** - When it was created
- ✅ **Medium** - Stone-cut, oil painting, sculpture, etc.
- ✅ **Description** - What the artwork shows
- ✅ **Significance** - Cultural and historical importance
- ✅ **Image URL** - Link to view the actual artwork online

### Click to View Real Art!

Each artwork includes a clickable link to see the actual piece:
- National Gallery of Canada
- Museum of Anthropology at UBC
- Artist websites and galleries
- Cultural institutions

## Example Display

```
The Enchanted Owl
By Kenojuak Ashevak (Inuit) - 1960
Stonecut print

Description: A landmark stonecut print celebrating its stylized,
lyrical depiction of an owl with long, flowing feathers.

Cultural Significance: This image helped introduce Inuit printmaking
to a global audience and remains one of the most recognizable works
of Canadian Inuit art.

[View Artwork →] (links to National Gallery)
```

## Educational Value

### Perfect For:
- ✅ Canadian history class projects
- ✅ Indigenous art presentations
- ✅ Cultural awareness education
- ✅ Art history studies
- ✅ Museum-quality references

### Teaches About:
- Famous Indigenous Canadian artists
- Different artistic mediums and techniques
- Cultural significance of artworks
- Evolution of Indigenous art from traditional to contemporary
- Diverse Indigenous cultures (Inuit, First Nations, Métis)

## Switching Modes

### Current: Art Gallery Mode
```env
ART_GALLERY_MODE=true
DEMO_MODE=false
```
→ Shows 24 real artworks

### Switch to Demo Mode
```env
ART_GALLERY_MODE=false
DEMO_MODE=true
```
→ Shows 10 cultural items (tools, objects)

### Switch to Live Mode
```env
ART_GALLERY_MODE=false
DEMO_MODE=false
# Add your API keys
GEMINI_API_KEY=your_key
GOOGLE_API_KEY=your_key
GOOGLE_CSE_ID=your_id
```
→ Live Google images + AI analysis

## Why Art Gallery Mode?

### vs Demo Mode:
- **More artworks**: 24 vs 10 items
- **Real artists**: Famous Indigenous creators
- **Art focus**: Paintings, prints, sculptures vs cultural tools
- **Direct links**: Click to see actual artworks online
- **Educational**: Learn about specific artists and their works

### vs Live Mode:
- **No API keys needed**: Works instantly
- **Curated content**: Hand-selected important works
- **Reliable**: Same artworks every time
- **Educational quality**: Museum-level descriptions
- **Free**: No API costs or quotas

## Art Movements Represented

- **Traditional Inuit Printmaking** (Cape Dorset)
- **Woodland Style** (Norval Morrisseau)
- **Northwest Coast Art** (Bill Reid, Susan Point)
- **Contemporary Indigenous Art** (Annie Pootoogook, Eldred Allen)
- **Abstract Indigenous Art** (Alex Janvier)
- **Métis Beadwork-Inspired Art** (Christi Belcourt)

## Q&A Feature

In Art Gallery Mode, the Q&A shows instructions for enabling Live Mode if you want AI-powered questions and answers.

## Technical Details

- **Data Source**: `indigenous_art_samples.zip`
- **Backend File**: `backend/src/data/artGalleryData.ts`
- **No API calls**: Everything pre-loaded
- **No internet required**: Works offline (except viewing external images)
- **Fast**: Instant loading, no waiting for API responses

## Benefits

### For Students:
- ✅ Learn about real Indigenous artists
- ✅ See actual museum-quality works
- ✅ Direct links to view full artworks
- ✅ Ready-made research material

### For Teachers:
- ✅ Curriculum-appropriate content
- ✅ Reliable for classroom use
- ✅ No setup or API keys needed
- ✅ Educational descriptions included

### For Presentations:
- ✅ Professional artwork display
- ✅ Artist attribution included
- ✅ Cultural context provided
- ✅ Links to original sources

## Where to See the Art

Many artworks are in major Canadian institutions:
- **National Gallery of Canada** (Ottawa)
- **Museum of Anthropology** (UBC, Vancouver)
- **Winnipeg Art Gallery**
- **McMichael Canadian Art Collection**

## Credits

Artwork information compiled from:
- National Gallery of Canada
- Art Canada Institute
- Inuit Art Foundation
- Indigenous art galleries and museums

All artworks remain the intellectual property of their respective artists and estates.

## Questions?

- **Want cultural items instead?** → Switch to Demo Mode
- **Want AI features?** → Switch to Live Mode
- **Want to learn more?** → Click the image links to see full artworks!

---

**TL;DR**: Art Gallery Mode shows 24 real Indigenous Canadian artworks by famous artists - perfect for your history class! 🎨
