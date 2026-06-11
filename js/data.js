// THAI GREEN NURSERY - BOTANICAL DATA REGISTRY

export const PLANTS = [
  {
    id: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    scientificName: "Monstera deliciosa",
    category: "Indoor",
    price: 999,
    oldPrice: 1299,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 34,
    badges: ["sale", "popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "Famous for its iconic leaf fenestrations, the Monstera Deliciosa is a statement piece for any modern home. It is resilient, fast-growing, and adapts beautifully to interior environments.",
    careInstructions: {
      light: "Thrives in bright, indirect sunlight. Avoid harsh direct rays which can burn the leaves.",
      water: "Water thoroughly when the top 2 inches of soil feel dry. Allow to drain completely.",
      soil: "Use a well-draining peat-based potting mix with perlite.",
      temp: "Prefers warm conditions between 18°C and 30°C. Keep away from drafts."
    },
    specifications: {
      origin: "Southern Mexico & Central America",
      height: "Can grow up to 6-8 feet indoors",
      toxic: "Toxic to dogs and cats due to calcium oxalate crystals."
    },
    reviews: [
      { user: "Aarav Sharma", rating: 5, date: "May 12, 2026", comment: "Absolutely stunning! Delivered healthy and packaged with extreme care. The leaves are already opening up." },
      { user: "Neha Patil", rating: 4, date: "April 28, 2026", comment: "Very nice plant. Took a few days to adjust to my room, but now it's growing a brand new split leaf!" }
    ]
  },{
    id: "snake-plant-laurentii",
    name: "Snake Plant Laurentii",
    scientificName: "Sansevieria trifasciata 'Laurentii'",
    category: "Indoor",
    price: 499,
    oldPrice: 599,
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 56,
    badges: ["popular"],
    difficulty: "Beginner-friendly",
    light: "Low Light",
    water: "Dry out completely",
    petSafe: false,
    size: "Small",
    description: "One of the most rugged house plants in existence. Laurentii features upright, sword-like leaves banded with gold. It cleanses indoor air and is incredibly forgiving of neglect.",
    careInstructions: {
      light: "Tolerates low light, but thrives in indirect medium to bright light.",
      water: "Very drought-tolerant. Water only when the soil is 100% dry (every 3-4 weeks).",
      soil: "Loose, sandy succulent soil with exceptional drainage.",
      temp: "Normal room temperatures (15°C to 24°C) are ideal."
    },
    specifications: {
      origin: "West Africa",
      height: "12 to 36 inches",
      toxic: "Toxic if consumed by pets."
    },
    reviews: [
      { user: "Vikram Sen", rating: 5, date: "June 01, 2026", comment: "Perfect for my dark bedroom. I forget to water it all the time and it still looks perfect." }
    ]
  },{
    id: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    scientificName: "Ficus lyrata",
    category: "Indoor",
    price: 1499,
    oldPrice: 1899,
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 42,
    badges: ["popular"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Large",
    description: "Highly sought-after by interior designers, the Fiddle Leaf Fig boasts large, sculptural fiddle-shaped leaves. It demands consistent conditions and attention to reward you with majestic growth.",
    careInstructions: {
      light: "Requires bright, consistent indirect light. Rotate the plant weekly to ensure even growth.",
      water: "Water when the top inch of soil is dry. Sensitive to overwatering and dry spells.",
      soil: "Rich, fast-draining potting soil in a pot with drainage holes.",
      temp: "Keep stable between 16°C and 24°C. Avoid AC vents."
    },
    specifications: {
      origin: "West African Rainforests",
      height: "Can reach up to 10 feet indoors if cared for",
      toxic: "Toxic to cats and dogs."
    },
    reviews: [
      { user: "Priya Nair", rating: 5, date: "May 20, 2026", comment: "A premium looking statement tree! It arrived healthy. Fingers crossed I can keep this diva happy!" }
    ]
  },{
    id: "variegated-monstera-albo",
    name: "Variegated Monstera Albo",
    scientificName: "Monstera deliciosa 'Albo Borsigiana'",
    category: "Rare Plants",
    price: 5999,
    oldPrice: 7999,
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviewCount: 12,
    badges: ["rare", "sale"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A botanical holy grail. This rare collector's specimen exhibits stunning white variegation patches against deep green fenestrated leaves. High demand, extremely limited quantities.",
    careInstructions: {
      light: "Needs lots of bright, indirect light to maintain the white variegation. Keep away from direct hot sun.",
      water: "Allow top 2-3 inches to dry out. Variegated parts are prone to browning if overwatered.",
      soil: "Chunky aroid mix: Orchid bark, perlite, charcoal, and coco coir.",
      temp: "Loves high humidity (60%+) and warmth (20°C to 28°C)."
    },
    specifications: {
      origin: "Greenhouse Cultivar (Japan origins)",
      height: "Climbing habit, provide moss pole",
      toxic: "Yes, toxic to domestic animals."
    },
    reviews: [
      { user: "Rohan Gupta", rating: 5, date: "June 03, 2026", comment: "Incredible variegation! Worth every rupee. Arrived in a wooden crate, perfectly insulated." }
    ]
  },{
    id: "golden-pothos",
    name: "Golden Pothos",
    scientificName: "Epipremnum aureum",
    category: "Indoor",
    price: 299,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 88,
    badges: ["popular"],
    difficulty: "Beginner-friendly",
    light: "Medium",
    water: "Weekly",
    petSafe: false,
    size: "Small",
    description: "Affectionately called the 'Devil's Ivy', the Golden Pothos is the ultimate beginner plant. With cascading heart-shaped green leaves splashed with gold variegation, it thrives in almost any home environment.",
    careInstructions: {
      light: "Adapts to low, medium, or bright light. Variegation is strongest in brighter settings.",
      water: "Water when the soil is mostly dry. Leaves will droop slightly to tell you they are thirsty.",
      soil: "Standard multi-purpose potting soil with good drainage.",
      temp: "Prefers temperatures between 15°C and 26°C."
    },
    specifications: {
      origin: "French Polynesia",
      height: "Vines can trail up to 10 feet long",
      toxic: "Mildly toxic to pets."
    },
    reviews: [
      { user: "Suresh K.", rating: 4, date: "May 15, 2026", comment: "Very fast growing vine! Already trailing off my bookshelf." }
    ]
  },{
    id: "bird-of-paradise",
    name: "White Bird of Paradise",
    scientificName: "Strelitzia nicolai",
    category: "Outdoor",
    price: 1899,
    oldPrice: 2499,
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 29,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Large",
    description: "Bring the tropics home with the Bird of Paradise. Its broad, banana-like leaves fan out elegantly, introducing instant architectural height and architectural splendor to porches, balconies, or sunny rooms.",
    careInstructions: {
      light: "Thrives in bright light, including several hours of direct morning sunlight.",
      water: "Keep soil consistently moist but never soggy. Water when the top inch is dry.",
      soil: "Rich, well-aerated soil mix.",
      temp: "Thrives in warm, tropical weather. Protect from cold below 10°C."
    },
    specifications: {
      origin: "South Africa",
      height: "Can reach 6-10 feet tall indoors",
      toxic: "Toxic to animals."
    },
    reviews: [
      { user: "Karan Johar", rating: 5, date: "March 18, 2026", comment: "Huge leaves! Instantly transformed my balcony into a luxury resort vibe." }
    ]
  },{
    id: "pink-princess-philodendron",
    name: "Pink Princess Philodendron",
    scientificName: "Philodendron erubescens 'Pink Princess'",
    category: "Rare Plants",
    price: 2499,
    oldPrice: 3499,
    image: "https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 22,
    badges: ["rare"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A gorgeous tropical plant displaying splashes and bands of bright bubblegum pink variegation. A centerpiece collector plant that will capture the eyes of any guest.",
    careInstructions: {
      light: "Requires bright indirect light. Insufficient light causes new leaves to emerge solid green.",
      water: "Allow the top half of the soil to dry out between waterings. Don't let water pool.",
      soil: "Highly aerated chunky soil (bark, peat, perlite).",
      temp: "Keep warm (18°C to 27°C) and provide decent humidity."
    },
    specifications: {
      origin: "Colombia hybrid",
      height: "Climbing vine, grows best on support",
      toxic: "Contains oxalates, harmful to pets."
    },
    reviews: [
      { user: "Maya Patel", rating: 5, date: "April 05, 2026", comment: "So much pink! Exceeded my expectations. The variegation is balanced and beautiful." }
    ]
  },{
    id: "zebra-haworthia",
    name: "Zebra Haworthia Succulent",
    scientificName: "Haworthiopsis attenuata",
    category: "Succulents & Cacti",
    price: 199,
    oldPrice: 249,
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 71,
    badges: ["popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Dry out completely",
    petSafe: true,
    size: "Small",
    description: "Featuring striking white horizontal ridges resembling zebra stripes across dark green rosettes, this Haworthia is compact, pet-friendly, and ideal for sunny desks or window ledges.",
    careInstructions: {
      light: "Bright indirect to direct light. Prefers sunny window sills.",
      water: "Soak and dry method. Water only when soil is completely bone dry.",
      soil: "Commercial cactus or succulent grit mix.",
      temp: "Thrives in warm conditions, but handles cool winters down to 5°C."
    },
    specifications: {
      origin: "Eastern Cape, South Africa",
      height: "3 to 6 inches tall",
      toxic: "Pet safe! Non-toxic to dogs and cats."
    },
    reviews: [
      { user: "Divya Roy", rating: 5, date: "June 02, 2026", comment: "So cute and small! Safe for my curious cat. Highly recommend." }
    ]
  }
,{
    id: "block-avocato",
    name: "Block Avocado",
    scientificName: "Persea americana",
    category: "Fruits & Spices",
    price: 650,
    oldPrice: null,
    image: "assets/avocado.png",
    rating: 4.7,
    reviewCount: 18,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A premium variety of Black Avocado known for its buttery texture and high oil content. Ready to be acclimated for your home garden.",
    careInstructions: {
      light: "Requires bright, direct to indirect sunlight for optimal fruit development.",
      water: "Water deeply once a week, allowing the top soil to dry out between waterings.",
      soil: "Requires loose, well-draining, sandy loam soil.",
      temp: "Thrives in warm, subtropical climates. Keep protected from extreme frost."
    },
    specifications: {
      origin: "Central America",
      height: "Grows up to 8-12 feet in home gardens",
      toxic: "Leaves and skin are toxic to pets."
    },
    reviews: [{"user": "Hari M.", "rating": 5, "date": "May 15, 2026", "comment": "Healthy graft, already showing new leaves."}]
  },{
    id: "watar-apple",
    name: "Water Apple",
    scientificName: "Syzygium samarangense",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 14,
    badges: [],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Also known as Jamrul, this tree produces crisp, watery, sweet bell-shaped fruits that are highly refreshing.",
    careInstructions: {
      light: "Enjoys bright, indirect sunlight or partial direct sun.",
      water: "Keep soil consistently moist but not waterlogged.",
      soil: "Rich, well-aerated organic potting mix.",
      temp: "Prefers warm, humid climates. Protect from dry drafts."
    },
    specifications: {
      origin: "Southeast Asia",
      height: "4-6 feet in pots, larger in ground",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "mangosteen",
    name: "Mangosteen",
    scientificName: "Garcinia mangostana",
    category: "Fruits & Spices",
    price: 800,
    oldPrice: null,
    image: "assets/miyazaki_mango.png",
    rating: 4.9,
    reviewCount: 9,
    badges: ["rare"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Known as the 'Queen of Fruits', mangosteen produces delicious sweet-and-sour white segments inside a purple rind.",
    careInstructions: {
      light: "Requires bright filtered light. Young plants need shade from harsh afternoon sun.",
      water: "Requires constant humidity and damp, well-draining soil.",
      soil: "Deep, rich organic soil with high water retention but good drainage.",
      temp: "Requires strict tropical warmth above 15°C."
    },
    specifications: {
      origin: "Sundaland & Moluccas",
      height: "Slow growing, behaves as medium-sized container plant",
      toxic: "Non-toxic to domestic animals."
    },
    reviews: [{"user": "Pranav R.", "rating": 5, "date": "June 02, 2026", "comment": "A rare gem! Packaged with extreme care, arrived perfectly healthy."}]
  },{
    id: "all-time-mango",
    name: "All Time Mango",
    scientificName: "Mangifera indica 'All Time'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 400,
    image: "assets/miyazaki_mango.png",
    rating: 4.8,
    reviewCount: 31,
    badges: ["sale", "popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A unique grafted mango variety that flowers and yields sweet, succulent mango fruits multiple times throughout the year.",
    careInstructions: {
      light: "Thrives in full direct sun. Place in the sunniest spot on your terrace or balcony.",
      water: "Water regularly during active growth, but let top soil dry out. Reduce water during flowering.",
      soil: "Sandy, well-drained loam soil.",
      temp: "Prefers warm temperatures. Will survive mild winter dips."
    },
    specifications: {
      origin: "India",
      height: "Grows 6-10 feet in container, can be pruned",
      toxic: "Sap and leaves can be mildly irritating to pets, fruit flesh is safe."
    },
    reviews: [{"user": "Sonia G.", "rating": 5, "date": "April 20, 2026", "comment": "Already has tiny green mangoes growing on it! Fantastic buy."}]
  },{
    id: "sensation-mango",
    name: "Sensation Mango",
    scientificName: "Mangifera indica 'Sensation'",
    category: "Fruits & Spices",
    price: 1500,
    oldPrice: 2000,
    image: "assets/miyazaki_mango.png",
    rating: 5.0,
    reviewCount: 7,
    badges: ["sale", "rare"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "An exquisite Florida cultivar renowned for its dark plum-red coloration and stringless, exceptionally sweet pulp.",
    careInstructions: {
      light: "Full, unobstructed sun is key to bringing out its signature red-purple hue.",
      water: "Water deeply, allowing the soil to dry out between waterings. Avoid waterlogging.",
      soil: "Rich, acidic, well-drained soil mixes.",
      temp: "Warm climate loving. Protect from heavy winds and frost."
    },
    specifications: {
      origin: "Florida, USA",
      height: "Dwarf growth habit, perfect for medium-to-large containers",
      toxic: "Keep pets away from leaves/sap."
    },
    reviews: []
  },{
    id: "harman-99-apple",
    name: "Harman 99 Apple",
    scientificName: "Malus domestica 'HRMN-99'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 399,
    image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 22,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A revolutionary low-chill apple variety developed in India that yields delicious apples in warm, tropical plain climates.",
    careInstructions: {
      light: "Full sunlight is required for fruit coloration and health.",
      water: "Keep the soil moderately moist, especially during fruit set.",
      soil: "Loamy, organic soil with good drainage.",
      temp: "Low-chill requirement (needs only 100-150 chilling hours) which makes it adapt to warm plains."
    },
    specifications: {
      origin: "Himachal Pradesh, India",
      height: "Grows up to 6-8 feet in deep pots",
      toxic: "Seeds contain amygdalin; keep whole fruits away from pets."
    },
    reviews: [{"user": "Vikram K.", "rating": 4, "date": "May 10, 2026", "comment": "Doing surprisingly well in Pune! Green leaves are shooting up."}]
  },{
    id: "darjiling-orenge",
    name: "Darjeeling Orange",
    scientificName: "Citrus reticulata 'Darjeeling'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 15,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A sweet, thin-skinned loose citrus cultivar popular in the Darjeeling hills, producing juicy and highly aromatic oranges.",
    careInstructions: {
      light: "Loves bright indirect light with some hours of morning direct sun.",
      water: "Water when top 1-2 inches of soil feel dry. Do not overwater.",
      soil: "Sandy, acidic loam with excellent drainage.",
      temp: "Prefers cooler temperatures but acclimates well to typical home spaces."
    },
    specifications: {
      origin: "Darjeeling, India",
      height: "4-6 feet tall in containers",
      toxic: "Citrus essential oils are toxic to dogs/cats."
    },
    reviews: []
  },{
    id: "five-finger-anjeer",
    name: "Five Finger Anjeer",
    scientificName: "Ficus carica 'Five Finger'",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 12,
    badges: [],
    difficulty: "Beginner-friendly",
    light: "Medium",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Distinguished by its hand-like five-lobed leaves, this fig variety yields highly nutritious, sweet purple-brown figs.",
    careInstructions: {
      light: "Thrives in medium to bright sunlight.",
      water: "Water thoroughly once a week. Drought tolerant once established.",
      soil: "Well-drained potting mix with high organic matter.",
      temp: "Loves warm weather but is surprisingly cold hardy."
    },
    specifications: {
      origin: "Mediterranean / India",
      height: "Grows up to 5-7 feet in containers",
      toxic: "Ficus sap can be mildly irritating to pet skin."
    },
    reviews: []
  },{
    id: "dekopon-orange",
    name: "Dekopon Orange",
    scientificName: "Citrus reticulata 'Dekopon'",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 19,
    badges: ["sale", "popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A seedless, sweet mandarin citrus hybrid characterized by its distinct top bump. Deemed one of the most delicious citrus varieties.",
    careInstructions: {
      light: "Requires bright direct/indirect sun for high sugar development in fruit.",
      water: "Regular deep waterings; allow pot to dry out moderately.",
      soil: "Well-drained soil rich in organic compost.",
      temp: "Prefers warm temperatures but tolerates mild winters."
    },
    specifications: {
      origin: "Japan",
      height: "Compact habit, grows 4-5 feet in containers",
      toxic: "Citrus peels are toxic to pets."
    },
    reviews: [{"user": "Rohan D.", "rating": 5, "date": "June 01, 2026", "comment": "Delighted to find Dekopon graft here! Plant is very healthy."}]
  },{
    id: "all-time-anjeer",
    name: "All Time Anjeer",
    scientificName: "Ficus carica 'All Time'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 16,
    badges: [],
    difficulty: "Beginner-friendly",
    light: "Medium",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A continuous fruiting fig cultivar that yields multiple crops of juicy, mineral-rich figs throughout all seasons.",
    careInstructions: {
      light: "Bright indirect or full morning sunlight.",
      water: "Water when topsoil is dry. Highly resilient to dry spells.",
      soil: "Universal loam with added perlite/grit.",
      temp: "Adapts beautifully to indoor rooms and balconies."
    },
    specifications: {
      origin: "Western Asia",
      height: "Grows to 4-6 feet in pots",
      toxic: "Keep pets away from white sap."
    },
    reviews: []
  },{
    id: "anna-apple",
    name: "Anna Apple",
    scientificName: "Malus domestica 'Anna'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 11,
    badges: [],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A low-chill apple variety originating from Israel, specifically suited to warm climates and yielding sweet, crisp red-flushed apples.",
    careInstructions: {
      light: "Direct sun or very bright indirect balcony position.",
      water: "Keep soil evenly damp but not soggy.",
      soil: "Organic, deep, loamy soils.",
      temp: "Performs exceptionally well in warm climates where normal apples won't grow."
    },
    specifications: {
      origin: "Israel",
      height: "Grows 6-8 feet in large planters",
      toxic: "Seeds contain amygdalin, harmful if chewed."
    },
    reviews: []
  },{
    id: "tejpatta",
    name: "Tejpatta (Bay Leaf)",
    scientificName: "Cinnamomum tamala",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 24,
    badges: ["sale"],
    difficulty: "Beginner-friendly",
    light: "Medium",
    water: "Weekly",
    petSafe: true,
    size: "Small",
    description: "The Indian bay leaf tree. Its highly aromatic leaves are a staple in Indian culinary preparations, providing sweet, clove-like undertones.",
    careInstructions: {
      light: "Enjoys moderate or filtered bright sunlight. Avoid burning summer midday rays.",
      water: "Water when the topsoil feels dry. Resilient to brief drying.",
      soil: "Well-drained soil rich in organic leaf compost.",
      temp: "Prefers warm conditions, but handles winter temperatures well."
    },
    specifications: {
      origin: "India & Himalayas",
      height: "Grows as a compact 3-5 feet shrub in indoor containers",
      toxic: "Leaves are safe for food use, but pets should not ingest whole tough leaves."
    },
    reviews: [{"user": "Amrita S.", "rating": 5, "date": "May 25, 2026", "comment": "Aromatic leaves, healthy root development. Fresh organic spices at home now!"}]
  },{
    id: "barbados-cherry",
    name: "Barbados Cherry",
    scientificName: "Malpighia emarginata",
    category: "Fruits & Spices",
    price: 750,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 13,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A tropical shrub famous for producing bright red cherries that are extremely rich in Vitamin C and antioxidants.",
    careInstructions: {
      light: "Thrives in full sun or bright indirect light.",
      water: "Water regularly, especially during fruiting season. Avoid soggy roots.",
      soil: "Slightly acidic, sandy, well-aerated potting media.",
      temp: "Loves warmth and humidity. Protect from temperatures below 10°C."
    },
    specifications: {
      origin: "Caribbean & Central America",
      height: "Grows up to 5 feet in containers",
      toxic: "Mildly toxic to pets if leaves are eaten in large amounts."
    },
    reviews: []
  },{
    id: "red-amla",
    name: "Red Amla",
    scientificName: "Phyllanthus emblica 'Red'",
    category: "Fruits & Spices",
    price: 380,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 8,
    badges: [],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A rare red-fruiting cultivar of Indian Gooseberry (Amla). Highly prized in Ayurveda for its health benefits.",
    careInstructions: {
      light: "Requires full sun for the best red fruit development.",
      water: "Water once or twice a week. Moderate drought tolerance.",
      soil: "Grows well in clayey, loamy or sandy soils with good drainage.",
      temp: "Warm climate loving, highly heat-tolerant."
    },
    specifications: {
      origin: "India",
      height: "Slow-growing, can be maintained at 5-7 feet in pots",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "green-capsule-grapes",
    name: "Green Capsule Grapes",
    scientificName: "Vitis vinifera 'Green Capsule'",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 10,
    badges: ["sale"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "An elegant fruiting vine that produces elongated, sweet green grapes. Needs trellis support to climb.",
    careInstructions: {
      light: "Full direct sunlight is crucial for high sugar levels in grapes.",
      water: "Deep watering weekly, letting soil dry out in between.",
      soil: "Rich compost, gravel and loam mixture.",
      temp: "Loves dry heat, prune heavily in winter for spring fruits."
    },
    specifications: {
      origin: "Mediterranean",
      height: "Climbing vine, requires trellis/moss pole",
      toxic: "Extremely toxic to dogs (causes kidney damage)."
    },
    reviews: []
  },{
    id: "thai-7-goava",
    name: "Thai 7 Guava",
    scientificName: "Psidium guajava 'Thai 7'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 450,
    image: "assets/black_diamond_guava.png",
    rating: 4.8,
    reviewCount: 27,
    badges: ["sale", "popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A very popular and fast-fruiting Thai guava cultivar that bears large, crisp green guavas with a sweet white interior.",
    careInstructions: {
      light: "Thrives in full sun or bright balconies.",
      water: "Water when the topsoil is dry. Keep soil moist but never soggy.",
      soil: "Universal rich potting soil with sand.",
      temp: "Extremely hardy and adapts well to hot conditions."
    },
    specifications: {
      origin: "Thailand",
      height: "Can fruit when small (3-4 feet) in containers",
      toxic: "Guava leaves and fruit are safe for pets."
    },
    reviews: [{"user": "Neelam T.", "rating": 5, "date": "May 18, 2026", "comment": "Arrived with thick roots, already growing new shoots."}]
  },{
    id: "ram-bhutan",
    name: "Rambutan",
    scientificName: "Nephelium lappaceum",
    category: "Fruits & Spices",
    price: 750,
    oldPrice: 850,
    image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 6,
    badges: ["sale", "rare"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "An exotic tropical tree bearing hairy, bright red fruits with translucent, sweet grape-like flesh.",
    careInstructions: {
      light: "Bright indirect light or filtered glasshouse conditions.",
      water: "Needs highly humid environment and damp, acidic soil.",
      soil: "Organic, deep, rich acidic soil mixes.",
      temp: "Strictly tropical (22°C to 35°C). Dies in cold or dry drafty rooms."
    },
    specifications: {
      origin: "Malaysia & Indonesia",
      height: "Grows as a beautiful large potted specimen",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "sweet-lancha-chiku",
    name: "Sweet Lancha Chiku",
    scientificName: "Manilkara zapota 'Lancha'",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: 500,
    image: "assets/cricket_ball_chiku.png",
    rating: 4.6,
    reviewCount: 12,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A premium variety of Sapodilla (Chiku) yielding elongated, sweet, brown fruits with a rich malty, brown sugar flavor.",
    careInstructions: {
      light: "Enjoys direct sun for several hours.",
      water: "Water when top 2 inches dry out. Drought-resistant once roots establish.",
      soil: "Well-drained sandy loam.",
      temp: "Thrives in warm, tropical plains."
    },
    specifications: {
      origin: "India / Central America",
      height: "Grows 5-8 feet in container",
      toxic: "Sap contains latex; keep away from curious pets."
    },
    reviews: []
  },{
    id: "vnr-goava",
    name: "VNR Guava",
    scientificName: "Psidium guajava 'VNR Bihi'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 400,
    image: "assets/black_diamond_guava.png",
    rating: 4.9,
    reviewCount: 21,
    badges: ["sale", "popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "India's largest guava cultivar. Produces jumbo-sized, crispy fruits with very few seeds and a premium sweet crunch.",
    careInstructions: {
      light: "Needs bright, direct sun on balcony/garden.",
      water: "Water thoroughly; do not let rootball dry out completely during fruiting.",
      soil: "Rich organic compost mixed with garden loam.",
      temp: "Very resilient, can handle Indian hot weather easily."
    },
    specifications: {
      origin: "Chhattisgarh, India",
      height: "Compact and easily managed in pots",
      toxic: "Safe for pets."
    },
    reviews: [{"user": "Vijay S.", "rating": 5, "date": "June 03, 2026", "comment": "Huge guava graft, already starting to bud. Excellent!"}]
  },{
    id: "pusha-lalima-mango",
    name: "Pusa Lalima Mango",
    scientificName: "Mangifera indica 'Pusa Lalima'",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: 499,
    image: "assets/miyazaki_mango.png",
    rating: 4.7,
    reviewCount: 14,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A beautiful mango cultivar developed by IARI, featuring attractive red skin and highly sweet, rich fiberless pulp.",
    careInstructions: {
      light: "Full, unobstructed sun.",
      water: "Regular deep waterings. Restrict water during winter to induce flowering.",
      soil: "Deep, well-draining garden mix.",
      temp: "Warm, sunny balconies."
    },
    specifications: {
      origin: "IARI, Delhi, India",
      height: "Grows up to 8-10 feet in large garden containers",
      toxic: "Mildly irritating sap for pets."
    },
    reviews: []
  },{
    id: "4-kg-mango",
    name: "4 Kg Mango",
    scientificName: "Mangifera indica '4kg'",
    category: "Fruits & Spices",
    price: 499,
    oldPrice: null,
    image: "assets/miyazaki_mango.png",
    rating: 4.8,
    reviewCount: 19,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A famous jumbo mango variety where single fruits can grow up to 3-4 kg in size. Sweet and low fiber.",
    careInstructions: {
      light: "Loves full sun on open terraces.",
      water: "Deep watering, letting topsoil dry out.",
      soil: "Organic potting mix with sand.",
      temp: "Thrives in tropical climates."
    },
    specifications: {
      origin: "India / Thailand",
      height: "Needs a larger container (20+ inch pot)",
      toxic: "Sap is toxic, fruit flesh is safe."
    },
    reviews: []
  },{
    id: "thai-chiku",
    name: "Thai Chiku",
    scientificName: "Manilkara zapota 'Thai'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: null,
    image: "assets/cricket_ball_chiku.png",
    rating: 4.7,
    reviewCount: 11,
    badges: [],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Thai Sapodilla variety known for its abundant fruiting, oval-shaped fruit, and very sweet brown-sugar pulp.",
    careInstructions: {
      light: "Full or partial direct sunlight.",
      water: "Water once a week, drought resistant once rooted.",
      soil: "Sandy, well-aerated potting mix.",
      temp: "Loves warm weather."
    },
    specifications: {
      origin: "Thailand",
      height: "Grows up to 5-6 feet in pots",
      toxic: "Sap contains latex."
    },
    reviews: []
  },{
    id: "green-avocado",
    name: "Green Avocado",
    scientificName: "Persea americana",
    category: "Fruits & Spices",
    price: 500,
    oldPrice: null,
    image: "assets/avocado.png",
    rating: 4.6,
    reviewCount: 9,
    badges: [],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "Healthy grafted Green Avocado tree. Perfect container fruit plant for balconies.",
    careInstructions: {
      light: "Bright indirect sun, protect young stems from sunscald.",
      water: "Water weekly, keep roots from sitting in stagnant water.",
      soil: "Extremely well-draining potting soil.",
      temp: "Warm climate loving."
    },
    specifications: {
      origin: "Mexico",
      height: "Grows 6-10 feet in container",
      toxic: "Leaves/bark are harmful to pets."
    },
    reviews: []
  },{
    id: "muzaffarpur-lichi",
    name: "Muzaffarpur Litchi",
    scientificName: "Litchi chinensis 'Muzaffarpur'",
    category: "Fruits & Spices",
    price: 360,
    oldPrice: 400,
    image: "assets/china_3_lichi.png",
    rating: 4.9,
    reviewCount: 23,
    badges: ["sale"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Large",
    description: "From the litchi capital of India. Grafted tree producing juicy, sweet, translucent litchi fruit in mid-summer.",
    careInstructions: {
      light: "Bright sunlight is needed. Enjoys high humidity.",
      water: "Keep soil moist at all times, do not let it dry out.",
      soil: "Deep, rich organic soil.",
      temp: "Requires hot summers and cool winters (low frost) for flowering."
    },
    specifications: {
      origin: "Muzaffarpur, Bihar, India",
      height: "Can grow 6-10 feet in large containers",
      toxic: "Litchi seeds contain toxins; keep away from pets."
    },
    reviews: [{"user": "Ramesh P.", "rating": 5, "date": "June 05, 2026", "comment": "Healthy plant, well branched. Looking forward to sweet litchis!"}]
  },{
    id: "black-berry",
    name: "Blackberry",
    scientificName: "Rubus fruticosus",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: 499,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 16,
    badges: ["sale", "popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Small",
    description: "Fast-growing thorny/thornless berry bush that produces juicy, antioxidant-packed sweet-tart blackberries.",
    careInstructions: {
      light: "Thrives in full sunlight to partial shade.",
      water: "Keep soil damp but not soggy, especially when fruiting.",
      soil: "Sandy, acidic soil mix with organic peat.",
      temp: "Highly temperature-hardy."
    },
    specifications: {
      origin: "Northern temperate zones",
      height: "Grows as trailing canes (2-4 feet) in pots",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "blu-palmar-mango",
    name: "Blue Palmer Mango",
    scientificName: "Mangifera indica 'Blue Palmer'",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: 550,
    image: "assets/miyazaki_mango.png",
    rating: 4.7,
    reviewCount: 11,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "An exotic Florida mango variety showing a stunning purple-blue skin color before ripening into yellow-orange, sweet fruit.",
    careInstructions: {
      light: "Requires full direct sun to develop the beautiful blue-purple blush.",
      water: "Water weekly. Allow container to drain completely.",
      soil: "Deep, rich, acidic garden soil.",
      temp: "Loves hot and humid conditions."
    },
    specifications: {
      origin: "Florida, USA",
      height: "Grows 6-10 feet, responds well to pruning",
      toxic: "Sap is mildly irritating."
    },
    reviews: []
  },{
    id: "ilayachi",
    name: "Elaichi (Cardamom)",
    scientificName: "Elettaria cardamomum",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 20,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Medium",
    water: "Weekly",
    petSafe: true,
    size: "Small",
    description: "The green cardamom spice plant. Features lush, ginger-like leaves that release a refreshing cardamom scent when brushed.",
    careInstructions: {
      light: "Prefers partial shade or filtered indoor light. Avoid direct hot sun.",
      water: "Likes constant moisture; don't let soil dry out completely.",
      soil: "Rich, porous potting soil that retains moisture.",
      temp: "Requires tropical temperature and humidity (above 18°C)."
    },
    specifications: {
      origin: "Western Ghats, India",
      height: "Upright growing fronds (3-4 feet in pots)",
      toxic: "Pet-safe and non-toxic."
    },
    reviews: [{"user": "Jyoti B.", "rating": 5, "date": "June 02, 2026", "comment": "Aromatic foliage, looks very ornamental on my window sill."}]
  },{
    id: "sweet-pomelo-jambura",
    name: "Sweet Pomelo (Jambura)",
    scientificName: "Citrus maxima",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: null,
    image: "assets/red_pomelo.png",
    rating: 4.6,
    reviewCount: 7,
    badges: [],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "Also known as Jambura or Robab Tenga, this citrus variety yields massive, sweet, pink/white pulped citrus fruits.",
    careInstructions: {
      light: "Full direct to indirect sun.",
      water: "Water thoroughly once a week, letting the soil dry slightly.",
      soil: "Rich, sandy, well-aerated soil mix.",
      temp: "Loves hot and warm conditions."
    },
    specifications: {
      origin: "Southeast Asia",
      height: "Grows up to 5-8 feet in containers",
      toxic: "Citrus is toxic to pets."
    },
    reviews: []
  },{
    id: "long-plant",
    name: "Laung (Clove) Plant",
    scientificName: "Syzygium aromaticum",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 400,
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 15,
    badges: ["sale"],
    difficulty: "Advanced",
    light: "Medium",
    water: "Weekly",
    petSafe: true,
    size: "Small",
    description: "The classic clove spice plant. Highly aromatic flower buds are dried and used globally as a rich warm culinary spice.",
    careInstructions: {
      light: "Requires warm, humid shade. Protect from hot direct sunlight.",
      water: "Keep soil evenly damp but never soggy.",
      soil: "Rich, acidic loam soil.",
      temp: "Strictly tropical, keeps warm above 15°C."
    },
    specifications: {
      origin: "Maluku Islands, Indonesia",
      height: "Grows as a beautiful compact pot shrub",
      toxic: "Safe for humans, keep concentrated oil away from pets."
    },
    reviews: []
  },{
    id: "long-malbery",
    name: "Long Mulberry",
    scientificName: "Morus alba 'Macroura'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 22,
    badges: ["sale", "popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A prolific mulberry variety yielding extremely long, sweet black mulberries (Shahtoot) that are honey-sweet.",
    careInstructions: {
      light: "Direct sun or bright balcony location.",
      water: "Water regularly, especially during fruit production.",
      soil: "Standard rich organic loam.",
      temp: "Highly heat tolerant and grows rapidly."
    },
    specifications: {
      origin: "Himalayas / China",
      height: "Can fruit at 2-3 feet height in container",
      toxic: "Non-toxic to pets."
    },
    reviews: [{"user": "Dilip V.", "rating": 5, "date": "May 30, 2026", "comment": "Amazing plant! Already fruiting, super sweet mulberries."}]
  },{
    id: "green-apple",
    name: "Green Apple",
    scientificName: "Malus domestica",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 13,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A low-chill green apple variety suitable for home gardening and balcony settings in warmer regions.",
    careInstructions: {
      light: "Requires bright direct sunlight.",
      water: "Water weekly, keep roots moderately damp.",
      soil: "Organic rich, well-draining garden soil.",
      temp: "Acclimated to warm climates."
    },
    specifications: {
      origin: "India",
      height: "Grows 5-7 feet in container",
      toxic: "Keep seeds away from pets."
    },
    reviews: []
  },{
    id: "super-bhagoa-anar",
    name: "Super Bhagwa Anar",
    scientificName: "Punica granatum 'Bhagwa'",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: 500,
    image: "assets/ganesh_anar.png",
    rating: 4.9,
    reviewCount: 30,
    badges: ["sale", "popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A premium variety of pomegranate famous for its glossy red rind, deep red arils, and soft seeds. Sweet and juicy.",
    careInstructions: {
      light: "Thrives in dry, hot conditions with full sun.",
      water: "Drought tolerant; water only when the soil is completely dry.",
      soil: "Sandy, gravelly, well-draining soil.",
      temp: "Loves hot temperatures, highly resilient."
    },
    specifications: {
      origin: "Maharashtra, India",
      height: "Grows up to 4-5 feet in containers",
      toxic: "Non-toxic to pets."
    },
    reviews: [{"user": "Deepak R.", "rating": 5, "date": "June 04, 2026", "comment": "Excellent graft! Already has red flowers blooming."}]
  },{
    id: "pink-jackfruit",
    name: "Pink Jackfruit",
    scientificName: "Artocarpus heterophyllus 'Pink'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 11,
    badges: ["sale"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Large",
    description: "A rare and exotic jackfruit variety producing large fruits with unique sweet pink-hued bulbs (carpels) that have a rich aroma.",
    careInstructions: {
      light: "Needs full direct sunlight.",
      water: "Water regularly, likes deep moist soil but needs drainage.",
      soil: "Deep loam rich in humus.",
      temp: "Loves hot tropical climate."
    },
    specifications: {
      origin: "Vietnam",
      height: "Needs a deep large tub container",
      toxic: "Sap can be mildly toxic to pets."
    },
    reviews: []
  },{
    id: "all-time-vietnam-malta",
    name: "All Time Vietnam Malta",
    scientificName: "Citrus sinensis 'Vietnam Malta'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 18,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "An excellent all-season sweet lime (Malta) hybrid producing juicy green-yellow sweet oranges with a thin peel.",
    careInstructions: {
      light: "Full sun is required for best yields.",
      water: "Keep soil moderately moist, especially during fruit set.",
      soil: "Rich, acidic citrus soil mix.",
      temp: "Very hardy, thrives in warm plain climates."
    },
    specifications: {
      origin: "Vietnam",
      height: "Compact 4-5 feet in pots",
      toxic: "Toxic to pets due to citrus oils."
    },
    reviews: []
  },{
    id: "black-jamun",
    name: "Black Jamun",
    scientificName: "Syzygium cumini",
    category: "Fruits & Spices",
    price: 300,
    oldPrice: 400,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 15,
    badges: ["sale"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "The Indian Blackberry or Java Plum. Yields highly nutritious dark purple fruits that are excellent for health.",
    careInstructions: {
      light: "Enjoys bright, direct sun.",
      water: "Drought tolerant once established. Water weekly.",
      soil: "Adapts to most soils with reasonable drainage.",
      temp: "Highly heat tolerant."
    },
    specifications: {
      origin: "India",
      height: "Grows up to 6-8 feet in containers",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "banana-mango",
    name: "Banana Mango",
    scientificName: "Mangifera indica 'Banana'",
    category: "Fruits & Spices",
    price: 300,
    oldPrice: null,
    image: "assets/miyazaki_mango.png",
    rating: 4.7,
    reviewCount: 12,
    badges: [],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A unique mango variety producing elongated, yellow fruits shaped like bananas. Exceptionally sweet and aromatic.",
    careInstructions: {
      light: "Requires full sun.",
      water: "Water weekly, avoid stagnant water.",
      soil: "Sandy-loam compost soil.",
      temp: "Loves hot tropical climate."
    },
    specifications: {
      origin: "Thailand",
      height: "Grows up to 6-8 feet in pots",
      toxic: "Flesh is safe, leaves are toxic to pets."
    },
    reviews: []
  },{
    id: "vastra-mango",
    name: "Vastra Mango",
    scientificName: "Mangifera indica 'Vastra'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: 450,
    image: "assets/miyazaki_mango.png",
    rating: 4.5,
    reviewCount: 9,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A premium variety of mango known for its heavy crops, outstanding sweet flavor, and lack of fiber.",
    careInstructions: {
      light: "Full direct sun.",
      water: "Water deeply once a week.",
      soil: "Rich organic loamy soil.",
      temp: "Thrives in Indian warm summers."
    },
    specifications: {
      origin: "India",
      height: "Grows up to 8 feet in container",
      toxic: "Sap is toxic to pets."
    },
    reviews: []
  },{
    id: "jayfal-plant",
    name: "Jayfal (Nutmeg) Plant",
    scientificName: "Myristica fragrans",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 14,
    badges: ["popular"],
    difficulty: "Advanced",
    light: "Medium",
    water: "Weekly",
    petSafe: false,
    size: "Small",
    description: "The nutmeg spice plant. A beautiful tropical evergreen yielding nutmeg (seed) and mace (red lacy covering).",
    careInstructions: {
      light: "Bright indirect light or filtered shade. High humidity is required.",
      water: "Keep soil moist at all times; do not allow roots to dry out.",
      soil: "Rich clay loam mixed with peat and perlite.",
      temp: "Requires continuous tropical warmth (20°C to 32°C)."
    },
    specifications: {
      origin: "Moluccas, Indonesia",
      height: "Grows as a slow-growing container plant",
      toxic: "Nutmeg contains myristicin, which is highly toxic to pets in quantity."
    },
    reviews: []
  },{
    id: "pusha-ambika-mango",
    name: "Pusa Ambika Mango",
    scientificName: "Mangifera indica 'Pusa Ambika'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: 550,
    image: "assets/miyazaki_mango.png",
    rating: 4.9,
    reviewCount: 16,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A hybrid mango variety developed by IARI, yielding regular crops of red-skinned, highly sweet, fiberless mangoes.",
    careInstructions: {
      light: "Full direct sun.",
      water: "Water weekly.",
      soil: "Universal sandy loam soil.",
      temp: "Loves hot climates."
    },
    specifications: {
      origin: "IARI, India",
      height: "Grows 6-8 feet in containers",
      toxic: "Sap is toxic to pets."
    },
    reviews: [{"user": "Kartik A.", "rating": 5, "date": "June 01, 2026", "comment": "Very healthy graft, growing new leaves rapidly."}]
  },{
    id: "sweet-star-fruit",
    name: "Sweet Star Fruit",
    scientificName: "Averrhoa carambola",
    category: "Fruits & Spices",
    price: 380,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 17,
    badges: ["popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A beautiful ornamental fruit tree that yields five-angled star fruits. Very sweet and juicy when ripe.",
    careInstructions: {
      light: "Bright, indirect to direct sun.",
      water: "Water regularly to keep soil damp during flowering/fruiting.",
      soil: "Acidic, organic compost mix.",
      temp: "Loves warmth and moisture. Highly cold sensitive."
    },
    specifications: {
      origin: "Southeast Asia",
      height: "Compact 4-6 feet in container",
      toxic: "Contains soluble oxalates; toxic to pets and humans with kidney issues."
    },
    reviews: []
  },{
    id: "china-3-lichi",
    name: "China 3 Litchi",
    scientificName: "Litchi chinensis 'China 3'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: 450,
    image: "assets/china_3_lichi.png",
    rating: 4.8,
    reviewCount: 14,
    badges: ["sale", "popular"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Large",
    description: "A famous and highly prized litchi cultivar known for its large, sweet, juicy fruits with small seeds and vibrant red skin.",
    careInstructions: {
      light: "Thrives in full sun or very bright indirect sunlight. Requires ample light for fruiting.",
      water: "Water regularly. Keep soil consistently moist, especially during flowering and fruit development.",
      soil: "Enjoys deep, rich, organic loam soil with excellent drainage.",
      temp: "Requires warm subtropical to tropical climate. Tolerates mild winter chill which helps induce flowering."
    },
    specifications: {
      origin: "China / India",
      height: "Can grow 6-8 feet in a large container with pruning.",
      toxic: "Litchi seeds contain toxins; keep away from dogs and cats."
    },
    reviews: [{"user": "Rajesh S.", "rating": 5, "date": "June 06, 2026", "comment": "The best litchi variety! Excellent packing and healthy plant."}]
  },{
    id: "green-apple-ber",
    name: "Green Apple Ber",
    scientificName: "Ziziphus mauritiana 'Green Apple Ber'",
    category: "Fruits & Spices",
    price: 300,
    oldPrice: 350,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 12,
    badges: ["sale"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Also known as Indian Jujube, this plant produces sweet, crispy, apple-like green fruits. Exceptionally easy to grow.",
    careInstructions: {
      light: "Requires full, direct sunlight for best fruiting.",
      water: "Water moderately; drought-tolerant once established.",
      soil: "Thrives in well-draining, sandy-loam soil.",
      temp: "Highly heat-tolerant, well-suited for warm climates."
    },
    specifications: {
      origin: "India",
      height: "Grows up to 5-7 feet in large containers",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "surinam-cherry",
    name: "Surinam Cherry",
    scientificName: "Eugenia uniflora",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 9,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A beautiful tropical shrub producing ribbed, pumpkin-shaped red cherries with a unique sweet-tangy flavor.",
    careInstructions: {
      light: "Prefers full sun to partial shade.",
      water: "Keep soil evenly moist but not waterlogged.",
      soil: "Rich, acidic, well-draining soil.",
      temp: "Prefers warm subtropical temperatures; protect from frost."
    },
    specifications: {
      origin: "South America",
      height: "Can be maintained at 4-6 feet in pots",
      toxic: "Flesh is safe; seeds are mildly toxic if ingested."
    },
    reviews: []
  },{
    id: "karileon-coconut",
    name: "Karileon Coconut",
    scientificName: "Cocos nucifera 'Karileon'",
    category: "Fruits & Spices",
    price: 699,
    oldPrice: 799,
    image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 15,
    badges: ["sale", "rare"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A premium, dwarf coconut cultivar highly sought after for terrace gardens. Yields sweet, refreshing coconut water.",
    careInstructions: {
      light: "Requires maximum direct sunlight and high humidity.",
      water: "Keep soil consistently moist; requires regular watering.",
      soil: "Sandy, saline-tolerant, extremely well-draining soil.",
      temp: "Strictly tropical; requires warm temperatures year-round."
    },
    specifications: {
      origin: "India",
      height: "Dwarf variety, slow-growing in large tubs",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "almond-plant",
    name: "Almond",
    scientificName: "Prunus dulcis",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 11,
    badges: [],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "Grafted almond plant suitable for home gardens. Produces beautiful pale pink blossoms followed by nutritious nuts.",
    careInstructions: {
      light: "Thrives in full sun.",
      water: "Water weekly; allow soil to dry between waterings.",
      soil: "Deep, loamy, well-draining soil.",
      temp: "Prefers warm, dry summers and cool winters."
    },
    specifications: {
      origin: "Mediterranean / Middle East",
      height: "Grows up to 6-8 feet in containers",
      toxic: "Almond hulls and seeds contain cyanogenic glycosides; toxic to pets."
    },
    reviews: []
  },{
    id: "sweet-orange",
    name: "Sweet Orange",
    scientificName: "Citrus sinensis",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 400,
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 20,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "Standard sweet orange tree. Very prolific bearer of sweet, juicy citrus fruits rich in Vitamin C.",
    careInstructions: {
      light: "Requires 6-8 hours of direct sun.",
      water: "Water deeply once a week; let topsoil dry out.",
      soil: "Rich, sandy, well-aerated citrus soil.",
      temp: "Loves warm weather; protect from hard frost."
    },
    specifications: {
      origin: "Southeast Asia",
      height: "Grows up to 5-6 feet in pots",
      toxic: "Citrus essential oils are toxic to dogs and cats."
    },
    reviews: []
  },{
    id: "mallika-mango",
    name: "Mallika Mango",
    scientificName: "Mangifera indica 'Mallika'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: null,
    image: "assets/miyazaki_mango.png",
    rating: 4.9,
    reviewCount: 18,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A highly premium hybrid mango. Known for its fiberless, exceptionally sweet orange pulp with rich notes of honey and melon.",
    careInstructions: {
      light: "Full, bright direct sun.",
      water: "Water thoroughly; let soil dry between waterings.",
      soil: "Organic potting mix with sand.",
      temp: "Thrives in warm, tropical locations."
    },
    specifications: {
      origin: "India",
      height: "Grows 6-8 feet in containers",
      toxic: "Leaves and sap are toxic to pets."
    },
    reviews: []
  },{
    id: "wood-apple",
    name: "Wood Apple",
    scientificName: "Limonia acidissima",
    category: "Fruits & Spices",
    price: 499,
    oldPrice: 550,
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 8,
    badges: ["sale"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Also known as Bael or Kavath, this tree produces hard-shelled fruits with highly aromatic, sweet-sour pulp.",
    careInstructions: {
      light: "Thrives in full sun or bright indirect light.",
      water: "Water moderately; drought resistant once established.",
      soil: "Resilient, grows in a variety of soils with drainage.",
      temp: "Very hardy, tolerates hot climates easily."
    },
    specifications: {
      origin: "India / Sri Lanka",
      height: "Can reach 5-6 feet in pots",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "cricket-ball-chiku",
    name: "Cricket Ball Chiku",
    scientificName: "Manilkara zapota 'Cricket Ball'",
    category: "Fruits & Spices",
    price: 300,
    oldPrice: null,
    image: "assets/cricket_ball_chiku.png",
    rating: 4.7,
    reviewCount: 13,
    badges: [],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Produces very large, round sapodilla fruits resembling cricket balls. Sweet, granular brown pulp with honey-like taste.",
    careInstructions: {
      light: "Requires bright direct sunlight.",
      water: "Water weekly; let top soil dry out.",
      soil: "Sandy, well-aerated loam.",
      temp: "Enjoys warm subtropical weather."
    },
    specifications: {
      origin: "India",
      height: "Grows up to 5-6 feet in container",
      toxic: "Sap contains latex, mildly irritating to pets."
    },
    reviews: []
  },{
    id: "green-grapes",
    name: "Green Grapes",
    scientificName: "Vitis vinifera 'Green'",
    category: "Fruits & Spices",
    price: 380,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 17,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Small",
    description: "Fast-growing grape vine suitable for balconies with trellis support. Produces sweet, seedless green grape bunches.",
    careInstructions: {
      light: "Needs maximum sun exposure to sweeten the fruit.",
      water: "Water deeply weekly; keep roots moderately damp.",
      soil: "Deep, loamy, well-draining soil.",
      temp: "Enjoys warm summers, handles mild winter chill well."
    },
    specifications: {
      origin: "Mediterranean / India",
      height: "Vining habit; easily trained on rails",
      toxic: "Extremely toxic to dogs and cats; keep away."
    },
    reviews: []
  },{
    id: "thai-katimon-mango",
    name: "Thai Katimon Mango",
    scientificName: "Mangifera indica 'Katimon'",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: null,
    image: "assets/miyazaki_mango.png",
    rating: 4.9,
    reviewCount: 22,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A celebrated all-time sweet mango cultivar from Thailand. Fruits multiple times a year; sweet and fleshy even when green.",
    careInstructions: {
      light: "Requires full direct sun.",
      water: "Regular weekly watering; do not waterlog.",
      soil: "Universal sandy loam soil.",
      temp: "Loves hot, humid environments."
    },
    specifications: {
      origin: "Thailand",
      height: "Grows up to 6-8 feet in large containers",
      toxic: "Sap is toxic to pets."
    },
    reviews: []
  },{
    id: "black-diamond-guava",
    name: "Black Diamond Guava",
    scientificName: "Psidium guajava 'Black Diamond'",
    category: "Fruits & Spices",
    price: 800,
    oldPrice: 999,
    image: "assets/black_diamond_guava.png",
    rating: 4.9,
    reviewCount: 7,
    badges: ["sale", "rare"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "An incredibly rare guava variety boasting striking dark purple-black foliage and dark purple guavas with pink flesh.",
    careInstructions: {
      light: "Full direct sunlight is crucial to maintain deep foliage color.",
      water: "Water weekly; do not allow roots to stay waterlogged.",
      soil: "Rich organic loam with good drainage.",
      temp: "Thrives in warm, tropical plain climates."
    },
    specifications: {
      origin: "Thailand",
      height: "Compact 4-6 feet in pots",
      toxic: "Safe for pets."
    },
    reviews: []
  },{
    id: "bombay-lichi",
    name: "Bombay Lichi",
    scientificName: "Litchi chinensis 'Bombay'",
    category: "Fruits & Spices",
    price: 380,
    oldPrice: 420,
    image: "assets/china_3_lichi.png",
    rating: 4.7,
    reviewCount: 14,
    badges: ["sale"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Large",
    description: "A popular Indian cultivar yielding bright red, sweet, and aromatic litchi fruits during mid-summer.",
    careInstructions: {
      light: "Full bright sun and high humidity.",
      water: "Keep soil moist; do not allow the rootball to dry out.",
      soil: "Deep, organic loam soil.",
      temp: "Requires cool winters for flowering and hot summers for fruit ripening."
    },
    specifications: {
      origin: "West Bengal, India",
      height: "Grows up to 6-8 feet in containers",
      toxic: "Seeds contain toxins; harmful to pets."
    },
    reviews: []
  },{
    id: "noor-jahan-mango",
    name: "Noor Jahan Mango",
    scientificName: "Mangifera indica 'Noor Jahan'",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: null,
    image: "assets/miyazaki_mango.png",
    rating: 4.8,
    reviewCount: 11,
    badges: ["rare"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "An incredibly grand mango variety of historical renown. Yields extremely large fruits with rich sweet flavor.",
    careInstructions: {
      light: "Requires full tropical sun.",
      water: "Deep weekly watering; reduce in winter.",
      soil: "Rich, well-draining garden mix.",
      temp: "Very warm temperatures required."
    },
    specifications: {
      origin: "Madhya Pradesh, India",
      height: "Needs a very large container (20+ inch pot)",
      toxic: "Leaves/sap are toxic to pets."
    },
    reviews: []
  },{
    id: "red-pomelo",
    name: "Red Pomelo",
    scientificName: "Citrus maxima 'Red'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: 450,
    image: "assets/red_pomelo.png",
    rating: 4.7,
    reviewCount: 10,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A gorgeous citrus tree producing huge fruits with sweet, juicy ruby-red pulp. Very refreshing.",
    careInstructions: {
      light: "Full direct to indirect sun.",
      water: "Water weekly; let the soil dry slightly.",
      soil: "Sandy, organic loam with excellent drainage.",
      temp: "Loves hot and warm conditions."
    },
    specifications: {
      origin: "Southeast Asia",
      height: "Grows up to 5-8 feet in containers",
      toxic: "Citrus is toxic to pets."
    },
    reviews: []
  },{
    id: "thai-all-time-jackfruit",
    name: "Thai All Time Jackfruit",
    scientificName: "Artocarpus heterophyllus 'Thai All Time'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 16,
    badges: ["popular"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Large",
    description: "A special grafted cultivar that fruits multiple times a year. Sweet, golden carpels with rich tropical aroma.",
    careInstructions: {
      light: "Requires full direct sun.",
      water: "Keep soil moist; likes regular watering.",
      soil: "Deep, rich loam with good drainage.",
      temp: "Loves hot and warm tropical weather."
    },
    specifications: {
      origin: "Thailand",
      height: "Grows 6-8 feet in large tubs",
      toxic: "Sap can be mildly toxic to pets."
    },
    reviews: []
  },{
    id: "kagji-lemon",
    name: "Kagji Lemon",
    scientificName: "Citrus limon 'Kagji'",
    category: "Fruits & Spices",
    price: 300,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 25,
    badges: ["popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Small",
    description: "The quintessential thin-skinned lemon of India. Highly juicy, acidic, and a heavy year-round bearer.",
    careInstructions: {
      light: "Needs direct terrace or balcony sun.",
      water: "Water weekly; let soil dry between waterings.",
      soil: "Sandy, acidic loam with organic compost.",
      temp: "Thrives in hot weather."
    },
    specifications: {
      origin: "India",
      height: "Compact 3-4 feet in pots",
      toxic: "Citrus oils are toxic to pets."
    },
    reviews: []
  },{
    id: "miyazaki-mango",
    name: "Miyazaki Mango",
    scientificName: "Mangifera indica 'Miyazaki'",
    category: "Fruits & Spices",
    price: 550,
    oldPrice: 699,
    image: "assets/miyazaki_mango.png",
    rating: 5.0,
    reviewCount: 19,
    badges: ["sale", "rare"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "Known as 'Egg of the Sun', this is the world's most premium mango. Features gorgeous ruby-red skin and exceptionally sweet, fiberless pulp.",
    careInstructions: {
      light: "Requires full, direct tropical sunlight to develop its ruby-red color.",
      water: "Water weekly; restrict slightly before flowering to induce blooms.",
      soil: "Premium well-drained organic loam mixed with sand.",
      temp: "Loves hot, humid weather; protect from cold drafts."
    },
    specifications: {
      origin: "Miyazaki, Japan",
      height: "Grows up to 6-8 feet in large tubs",
      toxic: "Sap is mildly irritating to pets."
    },
    reviews: []
  },{
    id: "aloo-bukhara",
    name: "Aloo Bukhara",
    scientificName: "Prunus domestica 'Aloo Bukhara'",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 9,
    badges: [],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "A hybrid plum variety suited for home gardens. Produces sweet-tart, juicy plums with smooth red-purple skin.",
    careInstructions: {
      light: "Requires bright direct sunlight.",
      water: "Water weekly; do not waterlog.",
      soil: "Organic rich, well-draining potting loam.",
      temp: "Prefers moderate to warm climates; requires mild winter chill."
    },
    specifications: {
      origin: "Central Asia / India",
      height: "Grows 5-7 feet in container",
      toxic: "Seeds contain cyanide compounds; toxic to pets."
    },
    reviews: []
  },{
    id: "star-fruit",
    name: "Star Fruit",
    scientificName: "Averrhoa carambola 'Star Fruit'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 400,
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 15,
    badges: ["sale"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "Yields standard sweet, five-angled star fruits. Very ornamental tree with beautiful lavender-pink blossoms.",
    careInstructions: {
      light: "Bright, indirect to direct sun.",
      water: "Water regularly during flowering and fruiting.",
      soil: "Acidic, organic compost mix with drainage.",
      temp: "Loves warmth; protect from frost."
    },
    specifications: {
      origin: "Southeast Asia",
      height: "Compact 4-6 feet in container",
      toxic: "Contains soluble oxalates; toxic to pets."
    },
    reviews: []
  },{
    id: "red-grapes",
    name: "Red Grapes",
    scientificName: "Vitis vinifera 'Red'",
    category: "Fruits & Spices",
    price: 430,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 12,
    badges: ["popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Small",
    description: "A vigorous grape vine yielding sweet, juicy red grape bunches. Needs trellis support on balconies.",
    careInstructions: {
      light: "Requires full sun.",
      water: "Water deeply weekly; keep roots damp.",
      soil: "Rich, well-draining garden mix.",
      temp: "Resilient in warm temperatures."
    },
    specifications: {
      origin: "Mediterranean",
      height: "Vining habit, easily managed",
      toxic: "Highly toxic to dogs and cats."
    },
    reviews: []
  },{
    id: "kesar-mango",
    name: "Kesar Mango",
    scientificName: "Mangifera indica 'Kesar'",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: 450,
    image: "assets/miyazaki_mango.png",
    rating: 4.9,
    reviewCount: 28,
    badges: ["sale", "popular"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "Known as the 'Queen of Mangoes'. Famous for its intense saffron aroma, bright orange pulp, and high sweetness.",
    careInstructions: {
      light: "Full direct sunlight is ideal.",
      water: "Water weekly; reduce in winter.",
      soil: "Sandy-loam compost mix.",
      temp: "Thrives in hot, dry summers."
    },
    specifications: {
      origin: "Gujarat, India",
      height: "Grows 6-8 feet in containers",
      toxic: "Leaves and sap are toxic to pets."
    },
    reviews: []
  },{
    id: "king-of-chakapat-mango",
    name: "King of Chakapat Mango",
    scientificName: "Mangifera indica 'King of Chakapat'",
    category: "Fruits & Spices",
    price: 399,
    oldPrice: null,
    image: "assets/miyazaki_mango.png",
    rating: 4.8,
    reviewCount: 14,
    badges: ["rare"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Large",
    description: "A rare Thai mango variety. Yields long, bright red-purple fruits with sweet, fiberless yellow-orange pulp.",
    careInstructions: {
      light: "Needs maximum sun exposure to develop its purple-red skin.",
      water: "Water deeply weekly.",
      soil: "Organic potting mix with sand.",
      temp: "Loves hot, humid weather."
    },
    specifications: {
      origin: "Thailand",
      height: "Grows up to 6-8 feet in large containers",
      toxic: "Sap is toxic to pets."
    },
    reviews: []
  },{
    id: "thai-bel",
    name: "Thai Bel",
    scientificName: "Aegle marmelos 'Thai Bel'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: 450,
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 7,
    badges: ["sale"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Thai cultivar of the holy Bael tree. Yields larger, sweeter fruit with a smoother rind. Excellent for health drinks.",
    careInstructions: {
      light: "Full or partial direct sun.",
      water: "Drought tolerant; water weekly.",
      soil: "Grows in any well-draining soil.",
      temp: "Very hardy; handles hot climates easily."
    },
    specifications: {
      origin: "Thailand",
      height: "Grows 5-6 feet in pots",
      toxic: "Safe for pets."
    },
    reviews: []
  },{
    id: "ganesh-anar",
    name: "Ganesh Anar",
    scientificName: "Punica granatum 'Ganesh'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: null,
    image: "assets/ganesh_anar.png",
    rating: 4.8,
    reviewCount: 16,
    badges: ["popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A highly productive pomegranate cultivar. Yields medium-sized fruits with soft pinkish arils and sweet juice.",
    careInstructions: {
      light: "Thrives in full sun.",
      water: "Water when the top soil dries out completely.",
      soil: "Sandy, well-draining soil.",
      temp: "Resilient in hot, dry conditions."
    },
    specifications: {
      origin: "Maharashtra, India",
      height: "Grows 4-5 feet in containers",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "tennis-ball-cherry",
    name: "Tennis Ball Cherry",
    scientificName: "Prunus avium 'Tennis Ball'",
    category: "Fruits & Spices",
    price: 1200,
    oldPrice: 1499,
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 5,
    badges: ["sale", "rare"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "An premium cherry variety producing jumbo-sized, deep crimson cherries that resemble small tennis balls in sweetness and size.",
    careInstructions: {
      light: "Requires bright direct sunlight.",
      water: "Water moderately; keep soil evenly damp but not soggy.",
      soil: "Deep, loamy, well-draining soil mixed with compost.",
      temp: "Requires cool winters and mild summers; protect from extreme heat."
    },
    specifications: {
      origin: "Europe / India",
      height: "Grows 5-7 feet in container",
      toxic: "Seeds and stems are toxic to pets."
    },
    reviews: []
  },{
    id: "golden-custard-apple",
    name: "Golden Custard Apple",
    scientificName: "Annona squamosa 'Golden'",
    category: "Fruits & Spices",
    price: 400,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 11,
    badges: ["rare"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A rare cultivar of Sitaphal with beautiful golden-yellow skin. Pulp is extremely sweet, creamy, and custard-like.",
    careInstructions: {
      light: "Requires bright, warm direct sun.",
      water: "Water weekly; do not allow roots to dry out completely during fruiting.",
      soil: "Sandy, organic loam with drainage.",
      temp: "Loves hot subtropical weather."
    },
    specifications: {
      origin: "India",
      height: "Grows 4-6 feet in container",
      toxic: "Seeds contain annonacin; keep away from pets."
    },
    reviews: []
  },{
    id: "red-diamond-guava",
    name: "Red Diamond Guava",
    scientificName: "Psidium guajava 'Red Diamond'",
    category: "Fruits & Spices",
    price: 350,
    oldPrice: 400,
    image: "assets/black_diamond_guava.png",
    rating: 4.8,
    reviewCount: 19,
    badges: ["sale"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Highly prized guava variety. Produces seedless, crispy fruit with beautiful dark pink-red flesh that is very sweet.",
    careInstructions: {
      light: "Requires full balcony sun.",
      water: "Water thoroughly once a week.",
      soil: "Rich compost mix with loam.",
      temp: "Very resilient in warm weather."
    },
    specifications: {
      origin: "Taiwan",
      height: "Compact pot variety, grows to 4-5 feet",
      toxic: "Safe for pets."
    },
    reviews: []
  },{
    id: "ruby-longone",
    name: "Ruby Longone",
    scientificName: "Dimocarpus longan 'Ruby'",
    category: "Fruits & Spices",
    price: 670,
    oldPrice: 750,
    image: "assets/ruby_longan.png",
    rating: 4.9,
    reviewCount: 13,
    badges: ["sale", "rare"],
    difficulty: "Advanced",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "A stunning longan variety featuring red leaves and grape-like clusters of ruby-red fruits with translucent, sweet pulp.",
    careInstructions: {
      light: "Needs full, direct sun to maintain its beautiful red hues.",
      water: "Keep soil moist; do not allow the rootball to dry out.",
      soil: "Deep, organic loam with excellent drainage.",
      temp: "Tropical evergreen; protect from strong cold winds."
    },
    specifications: {
      origin: "Thailand / Vietnam",
      height: "Grows 5-7 feet in container",
      toxic: "Seeds contain saponins; harmful to pets."
    },
    reviews: []
  },{
    id: "red-jambura-water-apple",
    name: "Red Jambura Water Apple",
    scientificName: "Syzygium samarangense 'Red Jambura'",
    category: "Fruits & Spices",
    price: 450,
    oldPrice: null,
    image: "assets/red_pomelo.png",
    rating: 4.6,
    reviewCount: 6,
    badges: [],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Medium",
    description: "Yields large, crisp, bell-shaped water apples with dark red skin and extremely juicy sweet flesh. Highly refreshing.",
    careInstructions: {
      light: "Likes direct or partial sun.",
      water: "Requires regular moisture; keep soil damp.",
      soil: "Organic, clay-loam potting mix.",
      temp: "Thrives in warm, humid weather."
    },
    specifications: {
      origin: "Southeast Asia",
      height: "Grows 4-6 feet in container",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  },{
    id: "cherry-plant",
    name: "Cherry",
    scientificName: "Prunus avium",
    category: "Fruits & Spices",
    price: 299,
    oldPrice: 350,
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 11,
    badges: ["sale"],
    difficulty: "Moderate",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: false,
    size: "Medium",
    description: "Grafted cherry variety suitable for home gardens. Produces clusters of sweet, glossy crimson cherries.",
    careInstructions: {
      light: "Thrives in full sun or bright indirect light.",
      water: "Water weekly; do not waterlog.",
      soil: "Rich, well-draining garden soil.",
      temp: "Prefers cooler temperatures but acclimated to mild climates."
    },
    specifications: {
      origin: "Europe / Asia",
      height: "Grows up to 5-6 feet in pots",
      toxic: "Leaves, stems, and seeds are toxic to pets."
    },
    reviews: []
  },{
    id: "strawberry-plant",
    name: "Strawberry",
    scientificName: "Fragaria x ananassa",
    category: "Fruits & Spices",
    price: 499,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 24,
    badges: ["popular"],
    difficulty: "Beginner-friendly",
    light: "Bright Indirect",
    water: "Weekly",
    petSafe: true,
    size: "Small",
    description: "Fast-growing runner-producing plant. Yields multiple sweet, juicy strawberries, perfect for hanging pots.",
    careInstructions: {
      light: "Requires 6+ hours of direct sunlight.",
      water: "Keep soil damp but not wet; water at the base.",
      soil: "Rich, slightly acidic, sandy loam.",
      temp: "Handles warm and cool climates very well."
    },
    specifications: {
      origin: "North America / Europe",
      height: "Compact 6-12 inches, trails over pot edges",
      toxic: "Non-toxic to pets."
    },
    reviews: []
  }];

export const CATEGORIES = [
  {
    id: "Indoor",
    name: "Indoor Plants",
    count: 14,
    description: "Air-purifying foliage, lush monsteras, and low-light survivors to brighten your home interior.",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80"
  },{
    id: "Outdoor",
    name: "Outdoor Beauties",
    count: 8,
    description: "Sun-loving tropical statements, hardy patio plants, and balcony statement makers.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80"
  },{
    id: "Rare Plants",
    name: "Rare & Collectors",
    count: 5,
    description: "Exotic cultivars with striking variegations, unique root habits, and highly coveted lineages.",
    image: "https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&w=800&q=80"
  },{
    id: "Succulents & Cacti",
    name: "Succulents & Cacti",
    count: 12,
    description: "Hardy, sculptural desert beauties requiring minimal watering. Perfect for bright workspaces.",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80"
  }
,{
    id: "Fruits & Spices",
    name: "Fruits & Spices",
    count: 72,
    description: "Nursery-grown premium fruit trees, Indian mango cultivars, exotic berries, and organic spice plants.",
    image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=800&q=80"
  }];

export const MEGA_MENU = {
  label: "Shop Plants",
  eyebrow: "Curated from our greenhouse",
  categories: CATEGORIES.map(category => ({
    id: category.id,
    label: category.name,
    description: category.description,
    image: category.image,
    href: `#shop?category=${encodeURIComponent(category.id)}`,
    ctaLabel: `Explore ${category.name}`
  }))
};

export const BLOG_POSTS = [
  {
    id: "watering-101",
    title: "The Golden Rules of Watering: How to Avoid Root Rot",
    category: "Watering",
    author: "Arjun Dev (Greenhouse Lead)",
    date: "June 02, 2026",
    excerpt: "Overwatering is the number one killer of houseplants. Learn how to read your plants' thirst cues and water like a botanist.",
    image: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=800&q=80",
    content: `
      <p>Ask any plant enthusiast what the most common struggle is, and they will tell you: <strong>watering</strong>. It seems simple, but getting it wrong is the quickest way to send a healthy plant to the compost bin.</p>
      
      <h3>1. Read the Soil, Not the Calendar</h3>
      <p>One of the biggest mistakes beginners make is watering on a strict schedule (e.g., 'every Tuesday'). Plants drink differently depending on the season, humidity, and sunlight. Instead, use the <strong>soil finger test</strong>. Push your index finger 2 inches into the soil. If it feels dry, it's time to water. If it feels cool and damp, wait.</p>
      
      <h3>2. The Soak & Drain Method</h3>
      <p>When you water, water thoroughly. Pour water evenly over the soil until it runs out of the drainage holes at the bottom. This ensures all roots receive moisture. <em>Crucial step:</em> Never let the pot sit in a pool of drained water in the saucer. This suffocates the roots, leading to anaerobic bacterial growth and root rot.</p>
      
      <h3>3. Watch for Thirst Signs</h3>
      <p>Plants have ways of communicating. Wrinkly leaves on succulents, drooping stems on Pothos, or crisping edges on ferns are clear signs of thirst. Learn to observe these subtle shifts before pulling out the watering can.</p>
    `
  },{
    id: "propagation-guide",
    title: "How to Propagate Pothos & Monsteras in Water",
    category: "Propagation",
    author: "Anjali Mehta",
    date: "May 25, 2026",
    excerpt: "Multiply your plant collection for free. A simple step-by-step guide to cloning your vines using node cutting techniques.",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
    content: `
      <p>Propagation is like botanical magic. With just a pair of clean shears, a jar of water, and a healthy mother plant, you can create dozens of new baby plants to gift your friends or expand your green sanctuary.</p>
      
      <h3>1. Locating the 'Node'</h3>
      <p>The node is the small brown bump on the stem where a leaf meets the branch. Nodes contain the specialized cells (meristems) required to develop roots. <strong>If you cut a stem without a node, it will never root!</strong></p>
      
      <h3>2. Making the Cut</h3>
      <p>Using sterilized pruning shears, cut the stem about 1/4 inch below a node at a 45-degree angle. Ensure your cutting has at least 1-2 leaves to photosynthesize energy while rooting.</p>
      
      <h3>3. Water Incubation</h3>
      <p>Place the cutting in a clean glass jar filled with room-temperature tap water. Ensure the node is submerged but the leaves remain dry. Place the jar in bright, indirect light. Change the water weekly to prevent algae build-up. In 2-4 weeks, you'll see tiny white roots emerge!</p>
    `
  },{
    id: "pest-prevention",
    title: "Natural Pest Control: Combatting Spider Mites and Mealybugs",
    category: "Pests",
    author: "Dr. Kabir Roy",
    date: "May 10, 2026",
    excerpt: "Don't let tiny invaders ruin your hard work. Learn how to mix a organic neem oil spray and protect your indoor foliage.",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
    content: `
      <p>Pests are an inevitable part of plant parenting. However, detecting them early and treating them with gentle, organic remedies can keep your plants thriving without exposing your home to harsh chemical pesticides.</p>
      
      <h3>1. Identifying the Culprits</h3>
      <p><strong>Mealybugs:</strong> Look like tiny, cottony white spots nestled in leaf joints. <strong>Spider Mites:</strong> Leave ultra-fine webbing on the undersides of leaves and cause speckled yellowing. <strong>Fungus Gnats:</strong> Tiny black flies buzzing around damp soil.</p>
      
      <h3>2. The Organic Neem Oil Recipe</h3>
      <p>Mix 1 teaspoon of cold-pressed organic neem oil, 1/2 teaspoon of mild liquid dish soap, and 1 liter of warm water in a spray bottle. The soap emulsifies the oil, allowing it to mix with water. Spray the entire plant, especially the undersides of leaves, once a week in the evening.</p>
      
      <h3>3. Quarantine New Arrivals</h3>
      <p>The best pest control is prevention. Always isolate new plants you bring home for 10-14 days to monitor for any hidden eggs or bugs before introducing them to your wider collection.</p>
    `
  }
];
import { CONFIG } from './config.js';

export const TESTIMONIALS = [
  {
    user: "Sanjana Roy",
    rating: 5,
    text: `The ${CONFIG.nurseryShortName} team is incredible! My Variegated Monstera arrived in perfect condition and is absolutely flourishing. Their customer service is exceptional.`,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    date: "June 05, 2026"
  },
  {
    user: "Amit Verma",
    rating: 5,
    text: "Highly recommend! The AI recommendation tool was spot on. I bought the Snake plant and it is super low-maintenance, perfect for my busy lifestyle.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    date: "June 01, 2026"
  },
  {
    user: "Meera Sen",
    rating: 5,
    text: "The packaging is premium and sustainable. No plastic waste and the plant care instruction booklets are so detailed and useful.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    date: "May 22, 2026"
  }
];
