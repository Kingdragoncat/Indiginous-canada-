// Real Indigenous Canadian Artworks
// Data extracted from indigenous_art_samples.zip

export interface Artwork {
  id: number;
  title: string;
  artist: string;
  culture: 'Inuit' | 'First Nations' | 'Métis';
  year?: string;
  medium: string;
  description: string;
  imageUrl: string;
  imageSourceUrl: string;
  significance: string;
}

export const artworks: Artwork[] = [
  {
    id: 1,
    title: 'The Enchanted Owl',
    artist: 'Kenojuak Ashevak',
    culture: 'Inuit',
    year: '1960',
    medium: 'Stonecut print',
    description: 'A landmark stonecut print celebrating its stylized, lyrical depiction of an owl with long, flowing feathers.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=The+Enchanted+Owl',
    imageSourceUrl: 'https://www.gallery.ca/collection/artwork/the-enchanted-owl',
    significance: 'This image helped introduce Inuit printmaking to a global audience and remains one of the most recognizable works of Canadian Inuit art.'
  },
  {
    id: 2,
    title: 'Androgyny',
    artist: 'Norval Morrisseau',
    culture: 'First Nations',
    year: '1983',
    medium: 'Monumental painting',
    description: 'A monumental painting exploring interconnectedness, identity, and spiritual themes through vivid colours and bold forms.',
    imageUrl: 'https://via.placeholder.com/800x600/8b4513/ffffff?text=Androgyny',
    imageSourceUrl: 'https://www.aci-iac.ca/art-books/norval-morrisseau/key-works/androgyny/',
    significance: 'Morrisseau intended the work as a decolonizing gesture and a symbolic offering to Canada, emphasizing reconciliation and mutual respect.'
  },
  {
    id: 3,
    title: 'The Wisdom of the Universe',
    artist: 'Christi Belcourt',
    culture: 'Métis',
    year: '2014',
    medium: 'Large-scale painting',
    description: 'A large-scale painting that mimics traditional Métis beadwork using hundreds of thousands of tiny dots.',
    imageUrl: 'https://via.placeholder.com/800x600/c71585/ffffff?text=The+Wisdom+of+the+Universe',
    imageSourceUrl: 'https://www.tvoarts.org/works-of-art/christi-belcourt-wisdom-of-the-universe',
    significance: 'The work speaks to ecological stewardship and the interdependence of species, connecting contemporary environmental concerns with Métis visual traditions.'
  },
  {
    id: 4,
    title: 'Man Changing into Thunderbird',
    artist: 'Norval Morrisseau',
    culture: 'First Nations',
    year: '1977',
    medium: 'Multi-panel work',
    description: 'A multi-panel work dramatizing transformation, myth, and Ojibway cosmology.',
    imageUrl: 'https://via.placeholder.com/800x600/8b4513/ffffff?text=Man+Changing+into+Thunderbird',
    imageSourceUrl: 'https://www.aci-iac.ca/art-books/norval-morrisseau/where-to-see/',
    significance: 'Its scale and narrative intensity make it one of Morrisseau\'s most powerful statements about spiritual change and cultural resurgence.'
  },
  {
    id: 5,
    title: 'The Raven and the First Men',
    artist: 'Bill Reid',
    culture: 'First Nations',
    year: '1978-1980',
    medium: 'Yellow cedar sculpture',
    description: 'Carved from laminated yellow cedar, depicting the Haida creation story of the raven finding the first humans in a clamshell.',
    imageUrl: 'https://via.placeholder.com/800x600/228b22/ffffff?text=The+Raven+and+the+First+Men',
    imageSourceUrl: 'https://moa.ubc.ca/2020/01/the-raven-and-the-first-men-from-conception-to-completion/',
    significance: 'The monumental sculpture sits in the Museum of Anthropology at UBC and is a central, iconic work of Northwest Coast art in Canada.'
  },
  {
    id: 6,
    title: 'Dream of Motherhood',
    artist: 'Pitseolak Ashoona',
    culture: 'Inuit',
    year: '1969',
    medium: 'Stonecut print',
    description: 'A colourful stonecut celebrating family life and Inuit domestic traditions.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Dream+of+Motherhood',
    imageSourceUrl: 'https://www.gallery.ca/collection/artist/pitseolak-ashoona',
    significance: 'Pitseolak\'s drawings and prints are essential records of mid-20th-century Inuit life and imagination, bridging oral history and visual culture.'
  },
  {
    id: 7,
    title: 'Talking on the Phone',
    artist: 'Annie Pootoogook',
    culture: 'Inuit',
    year: '2003',
    medium: 'Coloured-pencil drawing',
    description: 'A finely observed drawing that captures ordinary, contemporary moments in northern life.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Talking+on+the+Phone',
    imageSourceUrl: 'https://www.gallery.ca/collection/artwork/talking-on-the-phone',
    significance: 'Pootoogook\'s candid, documentary approach gave visibility to everyday experiences in Cape Dorset and shifted national perceptions of contemporary Inuit art.'
  },
  {
    id: 8,
    title: 'Windbreak',
    artist: 'Gilbert Hay',
    culture: 'Inuit',
    year: '1991',
    medium: 'Stone carving',
    description: 'An evocative carving demonstrating skill with local stone and commitment to representing Inuit life and landscape.',
    imageUrl: 'https://via.placeholder.com/800x600/708090/ffffff?text=Windbreak',
    imageSourceUrl: 'https://www.inuitartfoundation.org/iaq-online/your-guide-to-some-of-historys-biggest-inuit-artists',
    significance: 'Hay\'s work bridges traditional carving techniques and personal narrative, making him a significant Labrador Inuit artist.'
  },
  {
    id: 9,
    title: 'Dancing Spirit',
    artist: 'Kiugak (Kiawak) Ashoona',
    culture: 'Inuit',
    medium: 'Stone sculpture',
    description: 'Fluid figures carved from serpentinite or stone that evoke shamanic presence, animals, and transformation.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Dancing+Spirit',
    imageSourceUrl: 'https://vault.wag.ca/artwork/dancing-spirit/',
    significance: 'Kiugak is a celebrated Cape Dorset carver whose dramatic forms helped define modern Inuit sculpture.'
  },
  {
    id: 10,
    title: 'Aknak Natinikhiyok',
    artist: 'Agnes Nanogak Goose',
    culture: 'Inuit',
    year: '1988',
    medium: 'Felt-tip pen on paper',
    description: 'Illustrates an epic shamanic tale in a single, vibrant image, blending storytelling and community memory.',
    imageUrl: 'https://via.placeholder.com/800x600/ff6347/ffffff?text=Aknak+Natinikhiyok',
    imageSourceUrl: 'https://www.inuitartfoundation.org/iaq-online/your-guide-to-some-of-historys-biggest-inuit-artists',
    significance: 'Nanogak Goose\'s work—often rendered in felt-tip pen and bright colours—preserves oral narratives and keeps regional stories visible to new audiences.'
  },
  {
    id: 11,
    title: 'Guardian of the Salmon',
    artist: 'Susan Point',
    culture: 'First Nations',
    medium: 'Public sculpture',
    description: 'Public sculptures and carved forms reinterpret traditional Salish design for contemporary contexts.',
    imageUrl: 'https://via.placeholder.com/800x600/228b22/ffffff?text=Guardian+of+the+Salmon',
    imageSourceUrl: 'https://www.menunuwich.ca/artist/susan-point',
    significance: 'Susan Point (Musqueam) celebrates cultural resilience and connects urban spaces with Musqueam visual languages.'
  },
  {
    id: 12,
    title: 'Snake Woman',
    artist: 'Jackson Beardy',
    culture: 'First Nations',
    medium: 'Narrative painting',
    description: 'Vivid narrative paintings that combine fable, history, and politics in bold, folkloric scenes.',
    imageUrl: 'https://via.placeholder.com/800x600/8b4513/ffffff?text=Snake+Woman',
    imageSourceUrl: 'https://www.aci-iac.ca/art-books/jackson-beardy/',
    significance: 'Jackson Beardy (Anishinaabe) highlights engagement with Indigenous storytelling and the social realities of his community.'
  },
  {
    id: 13,
    title: 'Winter Ravens',
    artist: 'Kenojuak Ashevak',
    culture: 'Inuit',
    year: '2002',
    medium: 'Stone-cut print',
    description: 'Birds loop across the page in rhythmic motion, capturing Arctic myth and movement.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Winter+Ravens',
    imageSourceUrl: 'https://nativecanadianarts.com/gallery/winter-ravens/',
    significance: 'A print from Cape Dorset exploring raven imagery through delicate stone-cut technique.'
  },
  {
    id: 14,
    title: 'Eternal Spirit',
    artist: 'Kenojuak Ashevak',
    culture: 'Inuit',
    year: '2011',
    medium: 'Stone-cut print',
    description: 'Evokes transformation and spirituality with bold lines and colour transitions.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Eternal+Spirit',
    imageSourceUrl: 'https://nativecanadianarts.com/gallery/eternal-spirit/',
    significance: 'Created in Ashevak\'s later years, exemplifying the enduring creativity of a pioneering Inuit artist.'
  },
  {
    id: 15,
    title: 'Tulugak',
    artist: 'Kenojuak Ashevak',
    culture: 'Inuit',
    year: '1979',
    medium: 'Lithograph',
    description: 'Presents the raven, or Tulugak, in a mythic posture.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Tulugak',
    imageSourceUrl: 'https://nativecanadianarts.com/gallery/kenojuak-ashevak-tulugak/',
    significance: 'The composition merges Inuit legend and modern graphic abstraction with graceful precision.'
  },
  {
    id: 16,
    title: 'Two Ravens',
    artist: 'Kenojuak Ashevak',
    culture: 'Inuit',
    year: '1969',
    medium: 'Stencil print',
    description: 'A minimalist print showing two ravens in motion, among Ashevak\'s earliest works.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Two+Ravens',
    imageSourceUrl: 'https://nativecanadianarts.com/gallery/two-ravens/',
    significance: 'Reflects Cape Dorset\'s innovative approach to printmaking in the late 1960s.'
  },
  {
    id: 17,
    title: 'Snappy Cold Spell',
    artist: 'Alex Janvier',
    culture: 'First Nations',
    year: '2023',
    medium: 'Acrylic on canvas',
    description: 'Combines colour fields and symbolic linework reflecting environmental themes.',
    imageUrl: 'https://via.placeholder.com/800x600/4169e1/ffffff?text=Snappy+Cold+Spell',
    imageSourceUrl: 'https://www.waddingtons.ca/snappy-cold-spell-by-alex-janvier/',
    significance: 'Reflects environmental themes and the resilience of northern identity by Dene artist Alex Janvier.'
  },
  {
    id: 18,
    title: 'The Old One',
    artist: 'Alex Janvier',
    culture: 'First Nations',
    year: '2001',
    medium: 'Oil on canvas',
    description: 'Centres sacred circles and eagle feathers, referencing Indigenous cosmology.',
    imageUrl: 'https://via.placeholder.com/800x600/cd853f/ffffff?text=The+Old+One',
    imageSourceUrl: 'https://zypgallery.ca/alex-janvier',
    significance: 'Janvier\'s brushwork weaves personal and cultural memory into abstract form.'
  },
  {
    id: 19,
    title: 'Tribute to Beaver Hills',
    artist: 'Alex Janvier',
    culture: 'First Nations',
    year: '1976',
    medium: 'Mural-scale painting',
    description: 'Representing the symbolic landscape of Beaver Hills.',
    imageUrl: 'https://via.placeholder.com/800x600/daa520/ffffff?text=Tribute+to+Beaver+Hills',
    imageSourceUrl: 'https://www.strathcona.ca/recreation-events/arts-and-culture/public-art/art-collection-indigenous-artists/',
    significance: 'Janvier\'s first major commission marking a declaration of Indigenous visual sovereignty.'
  },
  {
    id: 20,
    title: 'Yellow Liner',
    artist: 'Alex Janvier',
    culture: 'First Nations',
    year: '2001',
    medium: 'Drip painting',
    description: 'Evokes the fringe of pow-wow dresses through abstract lines.',
    imageUrl: 'https://via.placeholder.com/800x600/ffd700/000000?text=Yellow+Liner',
    imageSourceUrl: 'https://www.gallery.ca/magazine/exhibitions/alex-janvier-the-circle-of-life-and-other-brilliant-forms-0',
    significance: 'Bridges abstraction, design, and Indigenous dress traditions.'
  },
  {
    id: 21,
    title: 'Birds from the Sea',
    artist: 'Kenojuak Ashevak',
    culture: 'Inuit',
    year: '1960',
    medium: 'Print',
    description: 'Birds merge with kelp-like forms in fluid motion, fusing land, sea, and sky.',
    imageUrl: 'https://via.placeholder.com/800x600/4682b4/ffffff?text=Birds+from+the+Sea',
    imageSourceUrl: 'https://firstarts.ca/usr/library/documents/main/2024-06-10-pdf-catalogue.pdf',
    significance: 'Captures the poetic rhythm of Arctic nature through Ashevak\'s signature graphic style.'
  },
  {
    id: 22,
    title: 'Festive Owl',
    artist: 'Kenojuak Ashevak',
    culture: 'Inuit',
    year: '1970',
    medium: 'Stone-cut print',
    description: 'A bold owl with crown-like feathers.',
    imageUrl: 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Festive+Owl',
    imageSourceUrl: 'https://firstarts.ca/usr/library/documents/main/first-arts-july-21-catalogue-complete.pdf',
    significance: 'One of Ashevak\'s iconic owl compositions, celebrating wisdom and spiritual guardianship.'
  },
  {
    id: 23,
    title: 'Mother and Child',
    artist: 'Anirnik Oshuitoq',
    culture: 'Inuit',
    medium: 'Print',
    description: 'A tender domestic scene infused with Inuit symbolism.',
    imageUrl: 'https://via.placeholder.com/800x600/d2691e/ffffff?text=Mother+and+Child',
    imageSourceUrl: 'https://en.wikipedia.org/wiki/Anirnik_Oshuitoq',
    significance: 'Oshuitoq\'s drawings blend traditional and settler imagery in a style that bridges cultures.'
  },
  {
    id: 24,
    title: 'Bird\'s Eye View',
    artist: 'Eldred Allen',
    culture: 'Inuit',
    year: '2018-2019',
    medium: 'Photographic series',
    description: 'Offers Arctic perspectives and skylines.',
    imageUrl: 'https://via.placeholder.com/800x600/87ceeb/000000?text=Bird\'s+Eye+View',
    imageSourceUrl: 'https://www.rcaanc-cirnac.gc.ca/eng/1636120363575/1636120424256',
    significance: 'Allen\'s work expands Inuit art into contemporary digital and photographic forms.'
  }
];
