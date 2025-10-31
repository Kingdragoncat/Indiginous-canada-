export interface CulturalItem {
  id: number;
  name: string;
  searchQuery: string; // Query to find images on Google
  culture: 'First Nations' | 'Inuit' | 'Métis';
  imageUrl?: string; // Dynamically fetched
  imageCaption?: string; // AI generated
  imageSource?: string; // From Google search
  imageSourceUrl?: string; // From Google search
  description: string;
  significance: string;
}

export const culturalItems: CulturalItem[] = [
  {
    id: 1,
    name: 'Inukshuk',
    searchQuery: 'Inukshuk stone landmark Arctic',
    culture: 'Inuit',
    description: 'A stone landmark or cairn built by stacking rocks, traditionally used by Inuit peoples of the Arctic.',
    significance: 'Inukshuks served as navigation aids, markers for hunting grounds, fishing places, camps, and other important locations. They symbolize guidance, safety, and hope, and have become a symbol of Inuit culture and the Canadian Arctic.'
  },
  {
    id: 2,
    name: 'Totem Pole',
    searchQuery: 'First Nations totem pole Pacific Northwest',
    culture: 'First Nations',
    description: 'Monumental carvings created by Indigenous peoples of the Pacific Northwest Coast, featuring beings from family crests, stories, and histories.',
    significance: 'Totem poles are important historical records and storytelling devices. They commemorate ancestors, cultural beliefs, and important events. Each figure and symbol carries deep meaning within the community.'
  },
  {
    id: 3,
    name: 'Métis Sash (Ceinture Fléchée)',
    searchQuery: 'Métis sash Ceinture Fléchée colorful woven',
    culture: 'Métis',
    description: 'A colorful woven belt featuring distinctive arrow patterns, traditionally finger-woven from wool or plant fibers.',
    significance: 'The Métis sash is a symbol of Métis identity and pride. Historically practical for holding tools and clothing, it became a distinctive cultural marker. The colors and patterns often represent family, region, or personal significance.'
  },
  {
    id: 4,
    name: 'Dreamcatcher',
    searchQuery: 'traditional dreamcatcher Ojibwe First Nations',
    culture: 'First Nations',
    description: 'A handmade willow hoop with a woven web or net, traditionally decorated with sacred items like feathers and beads.',
    significance: 'Originating from Ojibwe culture, dreamcatchers were believed to filter dreams, allowing good dreams to pass through while catching bad dreams in the web. They represent protection, especially for children, and have deep spiritual significance.'
  },
  {
    id: 5,
    name: 'Qulliq (Kudlik)',
    searchQuery: 'Qulliq Inuit oil lamp soapstone',
    culture: 'Inuit',
    description: 'A traditional Inuit oil lamp carved from soapstone, burning seal or whale oil with a wick made from arctic cotton or moss.',
    significance: 'The qulliq was essential for survival in the Arctic, providing light, heat, and a means to cook food. It holds deep cultural and spiritual significance, often tended by women and used in ceremonies. It symbolizes warmth, life, and the continuity of Inuit culture.'
  },
  {
    id: 6,
    name: 'Medicine Wheel',
    searchQuery: 'Medicine Wheel stone formation First Nations Alberta',
    culture: 'First Nations',
    description: 'A sacred hoop divided into four quadrants, representing the interconnectedness of all living things and the cycles of life.',
    significance: 'Medicine wheels represent balance, harmony, and the four cardinal directions, seasons, stages of life, and aspects of wellness (physical, mental, emotional, spiritual). They are used for teaching, ceremony, and healing practices across many First Nations cultures.'
  },
  {
    id: 7,
    name: 'Métis Jigging',
    searchQuery: 'Métis jigging Red River Jig dancers',
    culture: 'Métis',
    description: 'A lively traditional dance combining Indigenous footwork with European jig elements, typically performed to fiddle music.',
    significance: 'Métis jigging represents the blending of Indigenous and European cultures that defines Métis identity. The Red River Jig is particularly iconic, showcasing the unique cultural fusion and vibrant community traditions of Métis people.'
  },
  {
    id: 8,
    name: 'Ulu Knife',
    searchQuery: 'Ulu knife Inuit traditional curved blade',
    culture: 'Inuit',
    description: 'A fan-shaped knife with a curved blade, traditionally used by Inuit women for skinning and preparing food.',
    significance: 'The ulu is an incredibly efficient tool that has been used for thousands of years. Its design allows for precise cutting with a rocking motion. Traditionally passed down from mother to daughter, it represents practical knowledge, survival skills, and women\'s roles in Inuit society.'
  },
  {
    id: 9,
    name: 'Wampum Belt',
    searchQuery: 'Wampum belt First Nations shell beads treaty',
    culture: 'First Nations',
    description: 'Belts made from white and purple shell beads, woven into patterns that record treaties, agreements, and historical events.',
    significance: 'Wampum belts served as sacred records and symbols of agreements between nations. They were used in diplomacy, ceremonies, and to preserve oral histories. Each belt tells a specific story and carries legal and spiritual weight in Indigenous governance.'
  },
  {
    id: 10,
    name: 'Métis Red River Cart',
    searchQuery: 'Red River cart Métis wooden two-wheeled',
    culture: 'Métis',
    description: 'A large two-wheeled cart made entirely of wood, designed for transporting goods across the prairies.',
    significance: 'The Red River cart was crucial to Métis trade and buffalo hunts in the 1800s. Built without metal parts so they could be easily repaired, these carts symbolize Métis ingenuity, adaptation, and their vital role in the fur trade and prairie economy.'
  }
];
