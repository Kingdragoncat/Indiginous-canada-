import { CulturalItem } from './culturalItems';

// Demo mode data with fallback images and pre-written descriptions
export const demoModeData: CulturalItem[] = [
  {
    id: 1,
    name: 'Inukshuk',
    searchQuery: 'Inukshuk stone landmark Arctic',
    culture: 'Inuit',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Inukshuk_Sunset.jpg/800px-Inukshuk_Sunset.jpg',
    imageCaption: 'This image shows a traditional Inukshuk standing against a beautiful Arctic landscape at sunset. The stone structure is carefully balanced, with rocks stacked to create a distinctive human-like figure. The Inukshuk appears to be positioned on rocky terrain, demonstrating the traditional construction method used by Inuit peoples. The image accurately represents this important cultural landmark, showing how these markers were built to be visible from a distance across the tundra.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Inukshuk_Sunset.jpg',
    description: 'A stone landmark or cairn built by stacking rocks, traditionally used by Inuit peoples of the Arctic.',
    significance: 'Inukshuks served as navigation aids, markers for hunting grounds, fishing places, camps, and other important locations. They symbolize guidance, safety, and hope, and have become a symbol of Inuit culture and the Canadian Arctic.'
  },
  {
    id: 2,
    name: 'Totem Pole',
    searchQuery: 'First Nations totem pole Pacific Northwest',
    culture: 'First Nations',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Totem_poles_in_Stanley_Park.jpg/800px-Totem_poles_in_Stanley_Park.jpg',
    imageCaption: 'The image displays magnificent totem poles showcasing traditional Pacific Northwest Coast Indigenous art. These tall wooden poles feature intricate carvings of various beings including animals, ancestors, and supernatural figures. The craftsmanship is evident in the detailed faces, wings, and symbolic designs painted in traditional colors. These totem poles accurately represent the storytelling tradition and artistic mastery of First Nations peoples, with each carved figure holding specific meaning within their cultural narratives.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Totem_poles_in_Stanley_Park.jpg',
    description: 'Monumental carvings created by Indigenous peoples of the Pacific Northwest Coast, featuring beings from family crests, stories, and histories.',
    significance: 'Totem poles are important historical records and storytelling devices. They commemorate ancestors, cultural beliefs, and important events. Each figure and symbol carries deep meaning within the community.'
  },
  {
    id: 3,
    name: 'Métis Sash (Ceinture Fléchée)',
    searchQuery: 'Métis sash Ceinture Fléchée colorful woven',
    culture: 'Métis',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Metis_Sash.jpg/800px-Metis_Sash.jpg',
    imageCaption: 'This image shows a beautiful Métis sash, also known as Ceinture Fléchée, displaying the distinctive arrow pattern weaving. The sash features vibrant colors including red, blue, yellow, and green, all finger-woven together in the traditional style. The intricate chevron or arrow-like patterns are clearly visible, demonstrating the skilled craftsmanship required to create these cultural items. This accurately represents a traditional Métis sash, showcasing the colorful and complex weaving technique that makes these sashes so distinctive.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Metis_Sash.jpg',
    description: 'A colorful woven belt featuring distinctive arrow patterns, traditionally finger-woven from wool or plant fibers.',
    significance: 'The Métis sash is a symbol of Métis identity and pride. Historically practical for holding tools and clothing, it became a distinctive cultural marker. The colors and patterns often represent family, region, or personal significance.'
  },
  {
    id: 4,
    name: 'Dreamcatcher',
    searchQuery: 'traditional dreamcatcher Ojibwe First Nations',
    culture: 'First Nations',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Dreamcatcher.svg/800px-Dreamcatcher.svg.png',
    imageCaption: 'The image depicts a traditional dreamcatcher with a circular willow hoop frame and an intricately woven web pattern in the center. Decorative elements including feathers and beads hang from the bottom, which are important components of authentic dreamcatchers. The web design shows the characteristic spider-web pattern that is central to the dreamcatcher\'s purpose. This accurately represents a traditional First Nations dreamcatcher, particularly reflecting Ojibwe cultural design and spiritual significance.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Dreamcatcher.svg',
    description: 'A handmade willow hoop with a woven web or net, traditionally decorated with sacred items like feathers and beads.',
    significance: 'Originating from Ojibwe culture, dreamcatchers were believed to filter dreams, allowing good dreams to pass through while catching bad dreams in the web. They represent protection, especially for children, and have deep spiritual significance.'
  },
  {
    id: 5,
    name: 'Qulliq (Kudlik)',
    searchQuery: 'Qulliq Inuit oil lamp soapstone',
    culture: 'Inuit',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Qulliq.jpg/800px-Qulliq.jpg',
    imageCaption: 'This image shows a traditional Inuit qulliq (oil lamp) carved from soapstone. The shallow, boat-shaped vessel displays the characteristic form that allowed for efficient burning of seal or whale oil. The carved stone has a natural, weathered appearance typical of soapstone artifacts. The design shows the functional simplicity that made the qulliq essential for Arctic survival. This accurately represents a traditional Inuit oil lamp, demonstrating both its practical design and cultural importance.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Qulliq.jpg',
    description: 'A traditional Inuit oil lamp carved from soapstone, burning seal or whale oil with a wick made from arctic cotton or moss.',
    significance: 'The qulliq was essential for survival in the Arctic, providing light, heat, and a means to cook food. It holds deep cultural and spiritual significance, often tended by women and used in ceremonies. It symbolizes warmth, life, and the continuity of Inuit culture.'
  },
  {
    id: 6,
    name: 'Medicine Wheel',
    searchQuery: 'Medicine Wheel stone formation First Nations Alberta',
    culture: 'First Nations',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Medicine_Wheel_at_Majorville%2C_Alberta.jpg/800px-Medicine_Wheel_at_Majorville%2C_Alberta.jpg',
    imageCaption: 'The image shows an ancient medicine wheel stone formation set on prairie landscape in Alberta. Stones are arranged in a circular pattern with spokes radiating from a central cairn, creating the distinctive wheel design. The archaeological site demonstrates the sacred geometric pattern used in First Nations spiritual practices. The stones, weathered by centuries of exposure, remain in their traditional arrangement. This accurately represents a historical medicine wheel, showing the important ceremonial and teaching sites used by First Nations peoples.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Medicine_Wheel_at_Majorville,_Alberta.jpg',
    description: 'A sacred hoop divided into four quadrants, representing the interconnectedness of all living things and the cycles of life.',
    significance: 'Medicine wheels represent balance, harmony, and the four cardinal directions, seasons, stages of life, and aspects of wellness (physical, mental, emotional, spiritual). They are used for teaching, ceremony, and healing practices across many First Nations cultures.'
  },
  {
    id: 7,
    name: 'Métis Jigging',
    searchQuery: 'Métis jigging Red River Jig dancers',
    culture: 'Métis',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Red_River_Jig_Competition.jpg/800px-Red_River_Jig_Competition.jpg',
    imageCaption: 'This image captures Métis dancers performing the traditional Red River Jig. The dancers are dressed in traditional Métis attire, often featuring colorful sashes and clothing. The energetic footwork and dynamic movement characteristic of Métis jigging is visible in their performance. The dance demonstrates the unique blend of Indigenous and European influences that defines Métis culture. This accurately represents Métis jigging, showing the lively traditional dance that combines Indigenous rhythms with European jig elements.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Red_River_Jig_Competition.jpg',
    description: 'A lively traditional dance combining Indigenous footwork with European jig elements, typically performed to fiddle music.',
    significance: 'Métis jigging represents the blending of Indigenous and European cultures that defines Métis identity. The Red River Jig is particularly iconic, showcasing the unique cultural fusion and vibrant community traditions of Métis people.'
  },
  {
    id: 8,
    name: 'Ulu Knife',
    searchQuery: 'Ulu knife Inuit traditional curved blade',
    culture: 'Inuit',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Ulu_knife.jpg/800px-Ulu_knife.jpg',
    imageCaption: 'The image shows a traditional Inuit ulu knife with its distinctive fan-shaped or semi-circular curved blade. The blade is mounted to a handle, demonstrating the ergonomic design that allows for the characteristic rocking cutting motion. The craftsmanship and functional design that has been refined over thousands of years is evident in the tool\'s form. This accurately represents a traditional ulu, showing the essential tool that has been central to Inuit women\'s work and daily life.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ulu_knife.jpg',
    description: 'A fan-shaped knife with a curved blade, traditionally used by Inuit women for skinning and preparing food.',
    significance: 'The ulu is an incredibly efficient tool that has been used for thousands of years. Its design allows for precise cutting with a rocking motion. Traditionally passed down from mother to daughter, it represents practical knowledge, survival skills, and women\'s roles in Inuit society.'
  },
  {
    id: 9,
    name: 'Wampum Belt',
    searchQuery: 'Wampum belt First Nations shell beads treaty',
    culture: 'First Nations',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Wampum_belt.jpg/800px-Wampum_belt.jpg',
    imageCaption: 'This image displays a historic wampum belt made from carefully arranged white and purple shell beads. The beads are woven into specific patterns that carry deep meaning and historical significance. The intricate design shows the skill required to create these important diplomatic and ceremonial objects. The patterns formed by the contrasting bead colors tell stories and record agreements. This accurately represents a traditional wampum belt, demonstrating their role as sacred records in First Nations governance and diplomacy.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Wampum_belt.jpg',
    description: 'Belts made from white and purple shell beads, woven into patterns that record treaties, agreements, and historical events.',
    significance: 'Wampum belts served as sacred records and symbols of agreements between nations. They were used in diplomacy, ceremonies, and to preserve oral histories. Each belt tells a specific story and carries legal and spiritual weight in Indigenous governance.'
  },
  {
    id: 10,
    name: 'Métis Red River Cart',
    searchQuery: 'Red River cart Métis wooden two-wheeled',
    culture: 'Métis',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Red_River_cart.jpg/800px-Red_River_cart.jpg',
    imageCaption: 'The image shows a historic Red River cart, displaying its distinctive two-wheeled design constructed entirely of wood. The large wooden wheels and simple frame demonstrate the ingenious construction that required no metal parts. The cart\'s design was perfectly adapted for prairie travel and could be easily repaired with available materials. This accurately represents the iconic Red River cart, showing the innovative transportation that was essential to Métis trade, buffalo hunts, and prairie life in the 1800s.',
    imageSource: 'Wikimedia Commons',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Red_River_cart.jpg',
    description: 'A large two-wheeled cart made entirely of wood, designed for transporting goods across the prairies.',
    significance: 'The Red River cart was crucial to Métis trade and buffalo hunts in the 1800s. Built without metal parts so they could be easily repaired, these carts symbolize Métis ingenuity, adaptation, and their vital role in the fur trade and prairie economy.'
  }
];
