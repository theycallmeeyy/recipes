import chickenInasalImg from '../assets/chicken_inasal.png';

export const recipes = [
  {
    id: "chicken-adobo",
    name: "Chicken Adobo",
    slug: "chicken-adobo",
    description: "The quintessential Filipino comfort dish, featuring chicken simmered slowly in a balanced broth of vinegar, soy sauce, garlic, black peppercorns, and bay leaves.",
    category: "Main Dishes",
    region: "Nationwide",
    prepTime: 15,
    cookTime: 40,
    totalTime: 55,
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { name: "Chicken, cut into serving pieces", amount: 1, unit: "kg", substitute: "Pork belly or firm tofu" },
      { name: "suka (coconut or cane vinegar)", amount: 0.5, unit: "cup" },
      { name: "toyo (soy sauce)", amount: 0.5, unit: "cup" },
      { name: "Garlic, crushed", amount: 8, unit: "cloves" },
      { name: "Whole black peppercorns", amount: 1, unit: "tbsp" },
      { name: "Dried bay leaves (laurel)", amount: 3, unit: "pieces" },
      { name: "Water", amount: 1, unit: "cup" },
      { name: "Cooking oil", amount: 2, unit: "tbsp" },
      { name: "Sugar (optional, for mild sweetness)", amount: 1, unit: "tsp" }
    ],
    instructions: [
      "In a large bowl, combine chicken pieces, soy sauce, vinegar, crushed garlic, whole black peppercorns, and bay leaves. Marinate in the refrigerator for at least 30 minutes (ideally overnight).",
      "Drain the chicken from the marinade, reserving the marinade liquid.",
      "Heat cooking oil in a large pot or pan over medium-high heat. Sear the chicken pieces until brown on all sides (about 5-8 minutes). Doing this in batches prevents crowding.",
      "Pour in the reserved marinade and water. Bring to a boil without stirring to let the acidity of the vinegar cook off.",
      "Reduce heat to low, cover, and let simmer for 25-30 minutes until the chicken is tender.",
      "Remove the lid and simmer for an additional 10 minutes to reduce the sauce to a thick consistency (or until it begins to render oil, depending on household preference). Adjust seasoning with sugar or salt if desired. Serve hot over garlic rice."
    ],
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop",
    tags: ["Chicken", "Pork", "Salty", "Sour"],
    culturalBackground: "Adobo is derived from the Spanish word 'adobar' (meaning marinade), but the cooking technique of preserving meat in vinegar and salt is indigenous to pre-colonial Austronesians. The acidity of the vinegar prevents bacterial growth in warm tropical climates. Over time, soy sauce introduced by Chinese traders replaced salt as the main savory element, yielding the modern dark adobo we know today.",
    variations: [
      "Adobong Puti (White Adobo): The traditional pre-colonial version which excludes soy sauce and uses salt instead.",
      "Adobo sa Gata: A Southern Luzon variation containing coconut milk and green chili peppers.",
      "Crispy Adobo: Seared chicken/pork shredded and fried until crispy, served alongside the reduced sauce."
    ],
    source: "National Commission for Culture and the Arts (NCCA)"
  },
  {
    id: "sinigang-na-baboy",
    name: "Sinigang na Baboy",
    slug: "sinigang-na-baboy",
    description: "A classic sour tamarind broth loaded with pork belly, radishes, eggplants, long beans, and leafy greens. It is the ultimate Filipino rainy day comfort soup.",
    category: "Soups & Stews",
    region: "Nationwide",
    prepTime: 20,
    cookTime: 60,
    totalTime: 80,
    servings: 6,
    difficulty: "Medium",
    ingredients: [
      { name: "Pork belly or ribs, cut into chunks", amount: 1, unit: "kg" },
      { name: "Tamarind fruit (or 1 pack sinigang mix)", amount: 1, unit: "pack", substitute: "Lemon juice or kamias" },
      { name: "Radish (labanos), sliced", amount: 1, unit: "medium" },
      { name: "Eggplant (talong), sliced", amount: 2, unit: "medium" },
      { name: "String beans (sitaw), cut into 2-inch pieces", amount: 1, unit: "bunch" },
      { name: "Water spinach (kang kong) leaves", amount: 1, unit: "bunch", substitute: "Spinach or baby bok choy" },
      { name: "Tomatoes, quartered", amount: 3, unit: "medium" },
      { name: "Onion, quartered", amount: 1, unit: "large" },
      { name: "Green finger chilies (sili ng haba)", amount: 3, unit: "pieces" },
      { name: "Water (or rice wash)", amount: 8, unit: "cups" },
      { name: "patis (fish sauce)", amount: 3, unit: "tbsp" }
    ],
    instructions: [
      "In a large pot, combine pork belly, tomatoes, onion, and fish sauce. Pour in water or rice wash. Bring to a boil.",
      "Lower heat to medium, cover, and simmer for 40-45 minutes until the pork is tender, skimming off any foam that rises to the surface.",
      "If using fresh tamarind, boil them in a separate cup of broth until soft, mash to extract juices, strain, and pour back into the pot. If using sinigang mix, stir it directly into the pot.",
      "Add the sliced radish and green finger chilies. Cook for 5 minutes.",
      "Add the string beans and eggplant. Cook for an additional 5 minutes.",
      "Turn off the heat, add the water spinach (kang kong), and cover the pot. The residual heat will steam the greens to perfection within 2-3 minutes. Serve hot with steamed white rice."
    ],
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop",
    tags: ["Pork", "Soup", "Sour"],
    culturalBackground: "Sinigang is an indigenous Filipino soup characterized by its sour taste profile. Souring agents vary depending on local agriculture—ranging from tamarind (sampalok) in Central Luzon, to guava (bayabas) or bilimbi (kamias) in other regions. It is highly valued for its hydrating qualities and ability to cool down the body through perspiration.",
    variations: [
      "Sinigang sa Bayabas: Simmered with ripe guavas, giving the broth a sweeter, milder sourness.",
      "Sinigang sa Kamias: Uses fresh bilimbi fruits, producing a sharp, clean sour flavor.",
      "Sinigang na Isda sa Miso: Prepared using fish (like salmon or milkfish) with miso paste added for an earthy depth."
    ],
    source: "National Commission for Culture and the Arts (NCCA)"
  },
  {
    id: "kare-kare",
    name: "Kare-Kare",
    slug: "kare-kare",
    description: "A festive stew of oxtail and vegetables cooked in a thick peanut sauce, vibrantly colored with annatto, and served with a side of salty fermented shrimp paste.",
    category: "Main Dishes",
    region: "Luzon",
    subRegion: "Central Luzon",
    prepTime: 25,
    cookTime: 120,
    totalTime: 145,
    servings: 6,
    difficulty: "Hard",
    ingredients: [
      { name: "Oxtail, cut into slices", amount: 1, unit: "kg", substitute: "Beef chuck or chuck roast" },
      { name: "Peanut butter (unsweetened, creamy)", amount: 1, unit: "cup" },
      { name: "Toasted ground rice (for thickening)", amount: 0.5, unit: "cup" },
      { name: "achuete (annatto seeds, soaked in 1/2 cup warm water)", amount: 3, unit: "tbsp" },
      { name: "Eggplant (talong), cut into thick slices", amount: 2, unit: "pieces" },
      { name: "String beans (sitaw), cut into 2-inch pieces", amount: 1, unit: "bunch" },
      { name: "Banana blossom (puso ng saging), sliced", amount: 1, unit: "piece" },
      { name: "Bok choy (pechay)", amount: 1, unit: "bunch" },
      { name: "Garlic, minced", amount: 5, unit: "cloves" },
      { name: "Onion, chopped", amount: 1, unit: "medium" },
      { name: "Beef broth (from boiling oxtail)", amount: 4, unit: "cups" },
      { name: "bagoong (fermented shrimp paste), sautéed, for serving", amount: 0.5, unit: "cup" }
    ],
    instructions: [
      "In a large pot, cover oxtail with water. Bring to a boil, skim the scum, then simmer over low heat for 2 to 2.5 hours until the meat is fork-tender. Reserve 4 cups of beef broth and set the meat aside.",
      "Strain the annatto seeds from the warm water, keeping the red-orange annatto water.",
      "In a clean pot, heat oil over medium heat. Sauté garlic and onions until fragrant.",
      "Add the tender oxtail. Stir in the peanut butter and the red annatto water until fully blended.",
      "Add the oxtail broth and bring to a simmer. Slowly stir in the toasted ground rice slurry to thicken the sauce.",
      "In a separate pot, blanch the vegetables (eggplant, string beans, banana blossom, and bok choy) in boiling water until crisp-tender. This keeps them from getting mushy and maintains their vibrant color.",
      "Arrange the cooked meat, thickened peanut sauce, and blanched vegetables in a clay pot (palayok). Serve hot with sautéed shrimp paste (bagoong) on the side. The dish is intentionally unsalted, as the bagoong provides the saltiness."
    ],
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop",
    tags: ["Beef", "Salty", "Nutty"],
    culturalBackground: "Kare-Kare is strongly associated with Pampanga (the culinary capital of the Philippines). The name is likely a duplication of 'kari' (curry), originating from Indian soldiers (Sepoys) who settled in the Cainta area during the British occupation in the 18th century. Deprived of traditional curry spices, they created a thick sauce using roasted peanuts and colored it with annatto.",
    variations: [
      "Beef Tripe Kare-Kare: Incorporates ox tripe along with beef meats.",
      "Seafood Kare-Kare: Modern variation featuring shrimp, squid, and mussels cooked in peanut sauce.",
      "Vegetarian Kare-Kare: Prepared entirely with local vegetables and served with a salted black bean condiment."
    ],
    source: "Philippine National Historical Commission / Culinary Heritage Records"
  },
  {
    id: "cebu-lechon",
    name: "Cebu Lechon",
    slug: "cebu-lechon",
    description: "World-famous spit-roasted pig stuffed with lemongrass, green onions, garlic, and local spices. It is famous for its crispy skin and aromatic, self-seasoned meat.",
    category: "Main Dishes",
    region: "Visayas",
    subRegion: "Cebu",
    prepTime: 40,
    cookTime: 180,
    totalTime: 220,
    servings: 12,
    difficulty: "Hard",
    ingredients: [
      { name: "Pork belly (slab, for home ovens)", amount: 2.5, unit: "kg", substitute: "Pork shoulder roast" },
      { name: "tanglad (lemongrass), crushed", amount: 5, unit: "stalks" },
      { name: "Garlic cloves, crushed", amount: 10, unit: "cloves" },
      { name: "Green onions (scallions), bruised", amount: 6, unit: "stalks" },
      { name: "Red onions, quartered", amount: 2, unit: "medium" },
      { name: "Sea salt", amount: 3, unit: "tbsp" },
      { name: "Black peppercorns, cracked", amount: 1.5, unit: "tbsp" },
      { name: "Evaporated milk (for brushing the skin)", amount: 0.25, unit: "cup" }
    ],
    instructions: [
      "Pat the pork belly slab completely dry with paper towels.",
      "Rub salt and cracked black pepper thoroughly over the meaty side of the belly.",
      "Arrange the crushed lemongrass stalks, garlic, green onions, and red onions down the center of the meat.",
      "Roll the pork belly tightly around the aromatic stuffing, securing it firmly with kitchen twine at 1-inch intervals. Prick the outer skin with a toothpick to let steam escape.",
      "Place on a wire rack over a baking sheet. Let it dry uncovered in the refrigerator for 2 hours to achieve crispier skin.",
      "Preheat the oven to 160°C (320°F). Roast the pork belly roll for 2.5 hours.",
      "Increase the oven temperature to 220°C (425°F). Lightly brush the skin with evaporated milk (which helps in browning and crisping), and roast for another 20-30 minutes until the skin bubbles and turns glass-crisp. Let rest for 15 minutes before carving."
    ],
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop",
    tags: ["Pork", "Roast", "Salty"],
    culturalBackground: "Lechon was introduced during the Spanish colonial period, originating from the Spanish 'lechón' (suckling pig). Over centuries, Cebu Lechon developed a unique style by stuffing the cavity with local herbs (lemongrass and spring onions), making the meat so flavorful that it is traditionally eaten without any gravy or sauce, unlike the Tagalog version which relies on a sweet-savory liver sauce.",
    variations: [
      "Tagalog-style Lechon: Mildly seasoned during roasting, served with a sweet-savory liver sauce (sarsa).",
      "Lechon Kawali: Pan-roasted pork belly boiled then deep-fried in a wok until golden and bubbly.",
      "Lechon Paksiw: Leftover lechon stewed in vinegar, garlic, brown sugar, and liver sauce."
    ],
    source: "Cebu City Tourism Commission Historical Archive"
  },
  {
    id: "bicol-express",
    name: "Bicol Express",
    slug: "bicol-express",
    description: "A fiery pork stew cooked in rich coconut milk, heavily spiced with green finger chilies and seasoned with savory shrimp paste.",
    category: "Main Dishes",
    region: "Luzon",
    subRegion: "Bicol",
    prepTime: 20,
    cookTime: 35,
    totalTime: 55,
    servings: 5,
    difficulty: "Medium",
    ingredients: [
      { name: "Pork belly, cut into small cubes", amount: 750, unit: "g" },
      { name: "Green finger chilies (sili ng haba), sliced", amount: 2, unit: "cups", substitute: "Jalapenos or bell peppers" },
      { name: "Bird's eye chili (sili ng labuyo), minced", amount: 4, unit: "pieces", substitute: "Serrano chilies" },
      { name: "gata (coconut cream)", amount: 2, unit: "cups" },
      { name: "Thin coconut milk", amount: 1, unit: "cup" },
      { name: "bagoong (shrimp paste)", amount: 2.5, unit: "tbsp" },
      { name: "Garlic, minced", amount: 5, unit: "cloves" },
      { name: "Ginger, minced", amount: 1, unit: "tbsp" },
      { name: "Onion, chopped", amount: 1, unit: "medium" },
      { name: "Salt and pepper", amount: 1, unit: "to taste" }
    ],
    instructions: [
      "To reduce heat (if desired), soak the sliced green finger chilies in salted water for 30 minutes, then drain and rinse thoroughly.",
      "In a pan over medium heat, sauté ginger, garlic, and onions until soft and fragrant.",
      "Add the pork belly and cook until lightly browned and fats begin to render (about 5-7 minutes).",
      "Stir in the shrimp paste and cook for 2 minutes to cook off the raw smell.",
      "Pour in the thin coconut milk and bring to a simmer. Lower the heat, cover, and cook for 15 minutes until the pork is tender.",
      "Add the green chilies, bird's eye chilies, and coconut cream. Simmer uncovered over low heat, stirring occasionally, until the sauce is thick and oily (about 10 minutes). Serve immediately with rice."
    ],
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop",
    tags: ["Pork", "Spicy", "Coconut"],
    culturalBackground: "Named after the passenger train from Manila to Legazpi (Bicol), Bicol Express was created in Manila by Cely Kalaw, inspired by her stay in the Bicol region where coconut milk and chilies are agricultural staples. Bicolano cuisine is unique in the Philippines for its extensive use of fresh chilies and heavy integration of coconut cream, influenced by its tropical geography.",
    variations: [
      "Vegetarian Bicol Express: Replaces pork with mushrooms, green beans, and eggplant.",
      "Seafood Bicol Express: Made with squid, shrimp, and mussels cooked in the spicy coconut base.",
      "Adobong Bicol Express: A fusion using soy sauce, vinegar, and coconut milk."
    ],
    source: "Bicol Regional Tourism Office Documentation"
  },
  {
    id: "laing",
    name: "Laing",
    slug: "laing",
    description: "Dried taro leaves shredded and slowly simmered in coconut milk, seasoned with ginger, pork, shrimp, and green bird's eye chilies.",
    category: "Main Dishes",
    region: "Luzon",
    subRegion: "Bicol",
    prepTime: 15,
    cookTime: 45,
    totalTime: 60,
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      { name: "Dried gabi leaves (taro leaves)", amount: 50, unit: "g" },
      { name: "gata (coconut cream)", amount: 2, unit: "cups" },
      { name: "Thin coconut milk", amount: 2, unit: "cups" },
      { name: "Pork belly, sliced into small strips", amount: 150, unit: "g" },
      { name: "bagoong (shrimp paste)", amount: 2, unit: "tbsp" },
      { name: "Ginger, sliced into julienne strips", amount: 2, unit: "tbsp" },
      { name: "Garlic, minced", amount: 5, unit: "cloves" },
      { name: "Onion, chopped", amount: 1, unit: "medium" },
      { name: "Green finger chilies (sili ng haba)", amount: 3, unit: "pieces" },
      { name: "Sili ng labuyo (bird's eye chili), chopped", amount: 3, unit: "pieces" }
    ],
    instructions: [
      "In a deep pot, sauté ginger, garlic, and onions until fragrant. Add the pork strips and sauté until they turn light brown.",
      "Add the shrimp paste and stir-fry for another minute.",
      "Pour in the thin coconut milk and bring to a simmer.",
      "Add the dried taro leaves. **CRITICAL STEP**: Do not stir the pot yet. Press the leaves down gently into the liquid. Stirring raw taro leaves into the liquid before they are soft can release microscopic calcium oxalate crystals, which cause a highly uncomfortable itchy sensation in the mouth.",
      "Simmer over low heat for 25-30 minutes until the leaves have fully absorbed the liquid and softened.",
      "Pour in the thick coconut cream, green finger chilies, and bird's eye chilies. Stir gently now. Simmer uncovered for 10-15 minutes until the sauce reduces and renders oil. Serve warm."
    ],
    image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=800&auto=format&fit=crop",
    tags: ["Vegetable", "Spicy", "Coconut"],
    culturalBackground: "Laing is a native dish of the Bicol region. Taro grows abundantly in Bicol's marshy soil. The drying of the leaves is a traditional preservation method. Historically, this dish was simple peasant food, utilizing abundant wild leaves and coconuts, but has risen to nationwide popularity as a vegetable delicacy.",
    variations: [
      "Pinangat: A sibling dish from Camalig, Bicol, where the ingredients are wrapped inside whole taro leaves and tied with coconut fronds before simmering in coconut milk.",
      "Seafood Laing: Dried fish (tinapa) or fresh crab meat is used instead of pork."
    ],
    source: "Bicol Heritage Society"
  },
  {
    id: "chicken-inasal",
    name: "Chicken Inasal",
    slug: "chicken-inasal",
    description: "Bacolod's signature grilled chicken, marinated in calamansi, lemongrass, vinegar, garlic, and ginger, basted with aromatic annatto oil while charcoal grilling.",
    category: "Main Dishes",
    region: "Visayas",
    subRegion: "Western Visayas",
    prepTime: 25,
    cookTime: 20,
    totalTime: 45,
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      { name: "Chicken quarters (legs and thighs)", amount: 4, unit: "pieces" },
      { name: "calamansi juice", amount: 0.25, unit: "cup" },
      { name: "suka (coconut vinegar)", amount: 0.5, unit: "cup" },
      { name: "tanglad (lemongrass), chopped and bruised", amount: 3, unit: "stalks" },
      { name: "Garlic, minced", amount: 8, unit: "cloves" },
      { name: "Ginger, grated", amount: 2, unit: "tbsp" },
      { name: "Brown sugar", amount: 1.5, unit: "tbsp" },
      { name: "Salt and cracked black pepper", amount: 1, unit: "to taste" },
      { name: "Margarine or butter (for baste)", amount: 0.5, unit: "cup" },
      { name: "achuete (annatto seeds, for oil)", amount: 3, unit: "tbsp" }
    ],
    instructions: [
      "In a large zip bag or bowl, combine calamansi juice, vinegar, chopped lemongrass, garlic, ginger, brown sugar, salt, and black pepper. Marinate chicken quarters in this mixture for 3-4 hours (do not exceed 12 hours as the acid will break down the meat fibers too much).",
      "Prepare the annatto oil: Heat margarine/butter and annatto seeds in a small saucepan over low heat until the fat turns a deep orange-red. Strain the seeds and set the oil aside.",
      "Prepare a charcoal grill to medium-heat. Wipe off excess marinade from the chicken.",
      "Place chicken on the grill. Grill for 15-20 minutes, turning every 3-5 minutes while basting generously with the warm annatto oil.",
      "Ensure the chicken is cooked through (internal temperature 74°C / 165°F). Serve hot on a banana leaf alongside steamed garlic rice drizzled with extra annatto oil, and a dipping bowl of soy sauce, calamansi, and bird's eye chili."
    ],
    image: chickenInasalImg,
    tags: ["Chicken", "Grilled", "Sour"],
    culturalBackground: "Inasal translates to 'roasted' in the Hiligaynon language. Originating in Bacolod City (specifically popular in a street layout called Manokan Country), Inasal differs from standard barbecue through its citrus-vinegar marinade (which lacks soy sauce) and its reliance on annatto-infused oil for its distinctive golden look and earthy taste.",
    variations: [
      "Inasal Pork Barbecue: Pork skewers marinated and grilled using the same Inasal ingredients.",
      "Inasal na Pakpak: Chicken wings threaded on bamboo skewers and grilled."
    ],
    source: "Bacolod City Cultural Tourism Portal"
  },
  {
    id: "pinakbet-ilocano",
    name: "Pinakbet Ilocano",
    slug: "pinakbet-ilocano",
    description: "An authentic Northern vegetable dish simmered in fermented fish sauce (bagoong isda). It features bitter melon, eggplant, okra, and tomatoes, cooked until shriveled.",
    category: "Main Dishes",
    region: "Luzon",
    subRegion: "Ilocos",
    prepTime: 15,
    cookTime: 25,
    totalTime: 40,
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      { name: "Bitter melon (ampalaya), sliced", amount: 1, unit: "medium" },
      { name: "Eggplant (talong), sliced", amount: 2, unit: "medium" },
      { name: "Okra, ends trimmed", amount: 10, unit: "pieces" },
      { name: "Ginger, sliced", amount: 1, unit: "tbsp" },
      { name: "Tomatoes, chopped", amount: 4, unit: "medium" },
      { name: "Onion, chopped", amount: 1, unit: "medium" },
      { name: "Fermented fish sauce (bagoong isda)", amount: 3, unit: "tbsp", substitute: "Anchovy sauce" },
      { name: "Crispy pork belly (bagnet) or chicharon", amount: 150, unit: "g" },
      { name: "Water", amount: 1, unit: "cup" }
    ],
    instructions: [
      "In a deep cooking pot, layer the tomatoes, onions, and ginger at the bottom.",
      "Add the bagnet (crispy pork belly) on top of the aromatics.",
      "Arrange the vegetables in layers: first the bitter melon (ampalaya) and okra, then the eggplants on top.",
      "Mix the bagoong isda with water, strain out the fish solids, and pour the liquid over the vegetables.",
      "Cover the pot tightly and bring to a boil over medium-high heat. Do not stir.",
      "Lower the heat. Periodically grab the handles of the pot and gently toss/shake the pot in a circular motion (called 'panakbet' or shaking) to distribute the liquids. Cook for 15-20 minutes until the vegetables are shriveled and tender. Top with extra crispy bagnet and serve."
    ],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop",
    tags: ["Vegetable", "Pork", "Salty"],
    culturalBackground: "The word Pinakbet is derived from the Ilocano word 'pinakebbet,' which means 'shriveled' or 'shrunk,' describing the appearance of the vegetables after being cooked in a covered pot with minimal water. True Ilocano Pinakbet uses fermented fish sauce (bagoong isda) instead of shrimp paste, and traditionally does not contain squash (kalabasa), which is common in the Southern Tagalog adaptation.",
    variations: [
      "Pinakbet Tagalog: Uses bagoong alamang (shrimp paste) instead of fish sauce, and includes calabaza squash (kalabasa) which sweetens the sauce.",
      "Seafood Pinakbet: Uses boiled shrimp and crabs for flavoring instead of pork."
    ],
    source: "Ilocos Norte Provincial Cultural Heritage Board"
  },
  {
    id: "halo-halo",
    name: "Halo-Halo",
    slug: "halo-halo",
    description: "The ultimate Philippine dessert: a colorful mixture of crushed ice, evaporated milk, and sweet layers like ube, leche flan, sweetened beans, and coconut gel.",
    category: "Desserts",
    region: "Nationwide",
    prepTime: 15,
    cookTime: 0,
    totalTime: 15,
    servings: 2,
    difficulty: "Easy",
    ingredients: [
      { name: "Sweetened saba bananas, sliced", amount: 2, unit: "tbsp" },
      { name: "Sweetened sweet potato (kamote), cubed", amount: 2, unit: "tbsp" },
      { name: "Sweetened red mung beans", amount: 2, unit: "tbsp" },
      { name: "Nata de coco (coconut gel)", amount: 2, unit: "tbsp" },
      { name: "Kaong (sugar palm fruit)", amount: 1, unit: "tbsp" },
      { name: "Macapuno (coconut sport strips)", amount: 2, unit: "tbsp" },
      { name: "Crushed or shaved ice", amount: 2, unit: "cups" },
      { name: "Evaporated milk", amount: 0.5, unit: "cup" },
      { name: "leche flan (for topping)", amount: 1, unit: "slice" },
      { name: "ube halaya (purple yam jam)", amount: 1, unit: "tbsp" },
      { name: "Pinipig (toasted pounded rice grain)", amount: 1, unit: "tsp" },
      { name: "Ube ice cream", amount: 1, unit: "scoop" }
    ],
    instructions: [
      "In a tall glass, layer the sweet ingredients at the bottom: sweetened bananas, sweet potato, red beans, palm fruits, nata de coco, and macapuno.",
      "Fill the glass to the brim with finely shaved or crushed ice.",
      "Pour the evaporated milk generously over the ice.",
      "Top the ice with a slice of leche flan, a spoonful of ube halaya, and a scoop of ube ice cream.",
      "Sprinkle pinipig on top. Serve immediately with a long spoon. The name means 'mix-mix', so the diner should stir the components together before eating."
    ],
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop",
    tags: ["Sweet", "Cold", "Dessert"],
    culturalBackground: "Halo-Halo evolved from the Japanese dessert 'kakigori' (specifically a variation called 'mitsumame'), brought by Japanese migrants who set up bazaar stalls in Manila before World War II. They served shaved ice with sweet red beans. Filipinos embraced the concept, substituting local tropical fruits, sweet root crops, and colonial dairy additions (evaporated milk and custard flan).",
    variations: [
      "Halo-Halo de Ilocos: A simpler version utilizing local brown sugarcane syrup (sinnublan) instead of milk and refined sugar.",
      "Knickerbocker: A Zamboanga variation utilizing fresh sliced fruits (mango, banana, watermelon) with jelly, milk, and strawberry ice cream."
    ],
    source: "National Museum of the Philippines Culinary Exhibit"
  },
  {
    id: "leche-flan",
    name: "Leche Flan",
    slug: "leche-flan",
    description: "A rich, silky caramel custard made of egg yolks, condensed milk, and evaporated milk, gently steamed in oval tin molds.",
    category: "Desserts",
    region: "Nationwide",
    prepTime: 20,
    cookTime: 35,
    totalTime: 55,
    servings: 8,
    difficulty: "Medium",
    ingredients: [
      { name: "Egg yolks", amount: 10, unit: "pieces" },
      { name: "Sweetened condensed milk (1 can)", amount: 390, unit: "g" },
      { name: "Evaporated milk (1 can)", amount: 370, unit: "ml" },
      { name: "Granulated white sugar (for caramel)", amount: 0.75, unit: "cup" },
      { name: "Vanilla extract", amount: 1, unit: "tsp" },
      { name: "Calamansi zest (optional, for citrus aroma)", amount: 0.5, unit: "tsp" }
    ],
    instructions: [
      "Divide the white sugar between two oval tin molds (lanera). Place a mold directly over low stovetop flame, melting and heating the sugar until it caramelizes into a golden brown syrup. Swirl to coat the bottom. Repeat with the second mold. Set aside to cool and harden.",
      "In a bowl, gently stir the egg yolks, condensed milk, evaporated milk, vanilla extract, and calamansi zest. **CRITICAL STEP**: Do not beat or whisk vigorously; you want to avoid creating air bubbles, which ruin the silky, dense texture of the flan.",
      "Strain the custard mixture through a fine mesh sieve or cheesecloth twice to ensure absolute smoothness.",
      "Pour the strained mixture into the caramelized tins. Cover the tins tightly with aluminum foil to prevent steam condensation from dripping onto the custard.",
      "Place in a steamer and steam over low heat for 30-35 minutes until the custard is set (a toothpick inserted in the center should come out clean).",
      "Let cool, then refrigerate for at least 3 hours. To serve, run a thin knife around the edge of the mold, invert onto a serving platter, and let the caramel cascade over the sides."
    ],
    image: "https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?w=800&auto=format&fit=crop",
    tags: ["Sweet", "Dessert"],
    culturalBackground: "Leche Flan is the Filipino adaptation of the Spanish 'flan de huevo' (egg flan). Introduced during the 333-year Spanish colonial period, it was historically baked using egg yolks left over from building churches—where egg whites were mixed with mortar and lime to create a strong adhesive binding agent for stone blocks.",
    variations: [
      "Flan de Ube: Infuses purple yam jam into the custard mixture before steaming.",
      "Chocoflan: A dual-layered cake featuring chocolate cake at the bottom and leche flan on top."
    ],
    source: "Philippine National Museum Records"
  },
  {
    id: "tiyula-itum",
    name: "Tiyula Itum",
    slug: "tiyula-itum",
    description: "An authentic Tausug beef soup from Sulu, cooked with charred coconut meat, ginger, turmeric, and lemongrass, resulting in a dark, rich broth.",
    category: "Soups & Stews",
    region: "Mindanao",
    subRegion: "Sulu Archipelago",
    prepTime: 30,
    cookTime: 90,
    totalTime: 120,
    servings: 6,
    difficulty: "Hard",
    ingredients: [
      { name: "Beef chuck or short ribs, cubed", amount: 1, unit: "kg" },
      { name: "Grated coconut (burnt dark and ground into paste)", amount: 0.75, unit: "cup" },
      { name: "Lemongrass (tanglad), stalks bruised", amount: 3, unit: "stalks" },
      { name: "Ginger, sliced", amount: 2, unit: "tbsp" },
      { name: "Turmeric (luyang dilaw), sliced", amount: 1, unit: "tbsp" },
      { name: "Garlic, minced", amount: 6, unit: "cloves" },
      { name: "Onions, chopped", amount: 2, unit: "medium" },
      { name: "Bird's eye chili (sili ng labuyo), chopped", amount: 2, unit: "pieces" },
      { name: "Water", amount: 6, unit: "cups" },
      { name: "Salt and black pepper", amount: 1, unit: "to taste" },
      { name: "Cooking oil", amount: 2, unit: "tbsp" }
    ],
    instructions: [
      "Prepare the burnt coconut paste (pamapa): Toast grated coconut meat in a dry pan over high heat, stirring continuously, until it turns completely black (charred but not ash). Grind it in a mortar or food processor with oil until it forms a smooth, dark paste.",
      "Rub the burnt coconut paste thoroughly onto the raw beef cubes. Let marinate for 20 minutes.",
      "Heat oil in a large pot. Sauté garlic, onions, ginger, and turmeric until soft.",
      "Add the beef coated in burnt coconut paste. Cook until the beef sears and releases its juices (about 10 minutes).",
      "Add the lemongrass stalks and pour in water. Bring to a boil.",
      "Lower the heat, cover, and simmer for 1 to 1.5 hours until the beef is fork-tender.",
      "Add the chopped bird's eye chilies. Season with salt and pepper to taste. Simmer for 5 minutes. The soup should be black, aromatic, and spicy. Serve hot."
    ],
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop",
    tags: ["Beef", "Soup", "Spicy", "Coconut"],
    culturalBackground: "Tiyula Itum is a royal dish of the Tausug people of Sulu, Mindanao. The name translates to 'Black Stew' in the Tausug language. The key ingredient is the charred coconut paste, which represents the culinary identity of Islamic Mindanao. It is traditionally served at Tausug weddings and during Hari Raya festivals.",
    variations: [
      "Goat Tiyula Itum: Prepared using goat meat (kambing) instead of beef, which has a gamier, richer profile.",
      "Chicken Tiyula Itum: A quicker variation utilizing chicken."
    ],
    source: "Mindanao State University Cultural Research Center"
  },
  {
    id: "pastil",
    name: "Pastil",
    slug: "pastil",
    description: "A popular Muslim-Filipino street food consisting of steamed rice topped with savory shredded chicken flakes, wrapped tightly in wilted banana leaves.",
    category: "Noodles & Rice",
    region: "Mindanao",
    subRegion: "Maguindanao",
    prepTime: 20,
    cookTime: 30,
    totalTime: 50,
    servings: 4,
    difficulty: "Medium",
    ingredients: [
      { name: "Chicken breast or thighs", amount: 500, unit: "g" },
      { name: "toyo (soy sauce)", amount: 4, unit: "tbsp" },
      { name: "suka (coconut vinegar)", amount: 1.5, unit: "tbsp" },
      { name: "Garlic, minced", amount: 6, unit: "cloves" },
      { name: "Onion, chopped", amount: 1, unit: "medium" },
      { name: "Ginger, grated", amount: 1, unit: "tsp" },
      { name: "Black pepper, ground", amount: 1, unit: "tsp" },
      { name: "Steamed white rice (warm)", amount: 4, unit: "cups" },
      { name: "Banana leaves (passed over flame to wilt)", amount: 4, unit: "pieces" },
      { name: "Cooking oil", amount: 3, unit: "tbsp" }
    ],
    instructions: [
      "In a pot, boil chicken in salted water until cooked through. Drain, let cool, and shred the meat into very fine, thin threads. Set aside.",
      "Heat oil in a pan over medium heat. Sauté garlic, onions, and ginger.",
      "Add the shredded chicken. Cook for 5 minutes until lightly dry.",
      "Add the soy sauce, vinegar, and ground black pepper. Simmer over low heat, stirring continuously, until the moisture is completely cooked out and the chicken is dry and slightly crispy (this dry chicken topping is called 'kagikit'). Adjust seasoning with salt if needed.",
      "Prepare the banana leaves: Wash them, wipe dry, and quickly pass them over an open flame on the stove for a few seconds until they turn shiny and pliable (this prevents cracking when folding).",
      "Assemble: Lay a banana leaf flat. Place 1 cup of warm steamed rice in the center, shaping it into an elongated mound. Top the rice with 2 tablespoons of the chicken kagikit.",
      "Fold the sides of the banana leaf over the rice, then fold the top and bottom ends tightly to seal. Let rest wrapped for 5 minutes so the warm rice absorbs the fragrance of the banana leaf. Serve."
    ],
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&auto=format&fit=crop",
    tags: ["Chicken", "Salty", "Rice"],
    culturalBackground: "Pastil (or Pater) is a traditional Maguindanaon dish. It is an affordable, portable meal designed for farmers and travelers, wrapped in biological materials that preserve food freshness. It has spread throughout Mindanao and into major Luzon cities as a popular, economical, and delicious student-friendly meal.",
    variations: [
      "Beef Pastil: Uses shredded beef instead of chicken.",
      "Fish Pastil: Uses shredded grilled or boiled fish (like tuna or milkfish) cooked in spices."
    ],
    source: "National Commission for Culture and the Arts (NCCA) / Maguindanao Heritage Project"
  },
  {
    id: "satti",
    name: "Satti Zamboanga",
    slug: "satti",
    description: "Zamboanga's favorite breakfast: grilled beef and chicken skewers served in a thick, spicy, sweet red sauce over steamed rice cakes.",
    category: "Snacks & Street Food",
    region: "Mindanao",
    subRegion: "Zamboanga Peninsula",
    prepTime: 30,
    cookTime: 40,
    totalTime: 70,
    servings: 4,
    difficulty: "Hard",
    ingredients: [
      { name: "Beef sirloin or chicken breast, cut into small strips", amount: 500, unit: "g" },
      { name: "Ginger, grated", amount: 1, unit: "tbsp" },
      { name: "Garlic, minced", amount: 5, unit: "cloves" },
      { name: "Turmeric powder", amount: 1.5, unit: "tsp" },
      { name: "Lemongrass (tanglad), chopped", amount: 1, unit: "stalk" },
      { name: "Brown sugar (for the sauce)", amount: 0.5, unit: "cup" },
      { name: "Red chili powder", amount: 1.5, unit: "tbsp", substitute: "Cayenne pepper" },
      { name: "Flour or cornstarch (to thicken)", amount: 3, unit: "tbsp" },
      { name: "Achuete water (annatto seeds soaked in water)", amount: 0.5, unit: "cup" },
      { name: "Salt and black pepper", amount: 1, unit: "to taste" },
      { name: "Bamboo skewers, soaked in water", amount: 12, unit: "pieces" },
      { name: "Ta'mu (steamed rice cake / puso)", amount: 4, unit: "pieces", substitute: "Steamed jasmine rice" }
    ],
    instructions: [
      "In a bowl, marinate meat with turmeric, half the garlic, half the ginger, salt, and pepper for 1 hour. Thread 3-4 small pieces of meat onto each bamboo skewer.",
      "Grill the skewers over hot charcoal until charred and cooked through (about 3-4 minutes per side). Set aside.",
      "Prepare the Satti Sauce: Sauté the remaining garlic, ginger, and chopped lemongrass in a saucepan. Add the annatto water, chili powder, and sugar. Pour in 3 cups of water and bring to a boil.",
      "Thicken the sauce: Mix the flour/cornstarch with 1/2 cup of water to create a slurry. Pour slowly into the boiling sauce while whisking continuously until the sauce becomes thick, smooth, and glossy. The sauce should be fiery red, sweet, and moderately spicy.",
      "Assemble: Cut the rice cakes (ta'mu) into cubes and place them in a wide soup plate. Pour a generous amount of hot red satti sauce over the rice, drowning it. Place the grilled skewers on top and serve immediately for breakfast."
    ],
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&auto=format&fit=crop",
    tags: ["Beef", "Chicken", "Spicy", "Sweet"],
    culturalBackground: "Satti is Zamboanga's adaptation of the Malay 'satay'. Introduced through historical trade routes connecting the Sulu Sultanate with Borneo and Malacca, it has been localized into a unique breakfast tradition. Zamboanga Satti is characterized by the tiny size of meat on skewers and the serving style where everything is submerged in a sweet-spicy thick gravy.",
    variations: [
      "Satti Kambing: Grilled goat meat skewers served in the same thick sauce.",
      "Liver Satti: Skewered pork or beef liver grilled and dipped in the sauce."
    ],
    source: "Zamboanga City Tourism and Cultural Office"
  },
  {
    id: "bulalo",
    name: "Bulalo",
    slug: "bulalo",
    description: "A simple yet rich beef soup from Batangas, slow-cooked for hours to extract flavors from beef shanks, bone marrow, sweet corn, and vegetables.",
    category: "Soups & Stews",
    region: "Luzon",
    subRegion: "CALABARZON",
    prepTime: 15,
    cookTime: 180,
    totalTime: 195,
    servings: 6,
    difficulty: "Medium",
    ingredients: [
      { name: "Beef shanks (with bone marrow exposed)", amount: 1.5, unit: "kg" },
      { name: "Sweet corn ears, cut into 3 pieces each", amount: 2, unit: "pieces" },
      { name: "Napa cabbage (pechay baguio) leaves", amount: 1, unit: "head", substitute: "Savoy cabbage" },
      { name: "Bok choy (pechay)", amount: 1, unit: "bunch" },
      { name: "Onion, chopped", amount: 2, unit: "large" },
      { name: "Whole black peppercorns", amount: 1, unit: "tbsp" },
      { name: "patis (fish sauce)", amount: 3, unit: "tbsp" },
      { name: "Water", amount: 10, unit: "cups" }
    ],
    instructions: [
      "In a deep, heavy pot, place the beef shanks and cover with water. Bring to a rapid boil for 10 minutes. Drain the meat and discard the water to remove all impurities and ensure a clear broth.",
      "Rinse the meat and return it to the pot. Add 10 cups of clean water, chopped onions, and whole black peppercorns. Bring to a boil.",
      "Once boiling, reduce heat to low, cover, and simmer for 2.5 to 3 hours until the beef is meltingly tender. Skim the oil and impurities off the surface occasionally.",
      "Stir in the fish sauce and add the sweet corn pieces. Simmer for 15 minutes until the corn is tender.",
      "Add the cabbage and bok choy leaves. Simmer for 3 minutes until the vegetables are crisp-tender. Serve immediately in a large bowl. Ensure each diner gets a portion of the rich bone marrow."
    ],
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?w=800&auto=format&fit=crop",
    tags: ["Beef", "Soup", "Salty"],
    culturalBackground: "Bulalo is native to the CALABARZON region, specifically Batangas, which is a major cattle-raising province in Luzon. Historically, it was prepared by boiling the less desirable cuts of beef (shanks and marrow bones) for long periods. It is highly sought after in cooler mountainous regions like Tagaytay.",
    variations: [
      "Sizzling Bulalo: The cooked beef shanks are removed from the broth and served on a hot cast iron plate with a rich brown mushroom gravy, with the clear soup served on the side.",
      "Sinigang na Bulalo (Sinibak): Combines the richness of bulalo marrow with the sourness of a tamarind broth."
    ],
    source: "Batangas Provincial Tourism, Culture and Arts Office"
  },
  {
    id: "pancit-palabok",
    name: "Pancit Palabok",
    slug: "pancit-palabok",
    description: "Rice noodles smothered in a rich, golden shrimp sauce, topped with crushed pork rinds, boiled egg slices, tinapa flakes, shrimp, and green onions.",
    category: "Noodles & Rice",
    region: "Nationwide",
    prepTime: 25,
    cookTime: 20,
    totalTime: 45,
    servings: 6,
    difficulty: "Hard",
    ingredients: [
      { name: "Bihon noodles (rice sticks)", amount: 500, unit: "g" },
      { name: "Shrimp heads (crushed in 2 cups water for juice)", amount: 1, unit: "cup" },
      { name: "achuete (annatto seeds, soaked for color)", amount: 2, unit: "tbsp" },
      { name: "Cornstarch (diluted in 1/2 cup water)", amount: 4, unit: "tbsp" },
      { name: "Garlic, minced", amount: 6, unit: "cloves" },
      { name: "patis (fish sauce)", amount: 2, unit: "tbsp" },
      { name: "Boiled shrimps, peeled", amount: 0.5, unit: "cup" },
      { name: "Crushed pork rinds (chicharon)", amount: 0.75, unit: "cup" },
      { name: "Smoked fish flakes (tinapa flakes)", amount: 0.25, unit: "cup" },
      { name: "Boiled eggs, sliced", amount: 2, unit: "pieces" },
      { name: "Scallions (green onions), chopped", amount: 0.25, unit: "cup" },
      { name: "calamansi (for serving)", amount: 4, unit: "pieces" }
    ],
    instructions: [
      "Soak bihon rice noodles in water for 15-20 minutes until soft. Drain. Cook in boiling water for 1-2 minutes. Drain and place on a large serving platter.",
      "Prepare the sauce: Strain the annatto seeds from the water, reserving the orange liquid. Strain the crushed shrimp head juices to remove shell fragments.",
      "In a pot, sauté minced garlic until golden brown. Remove half of the garlic for topping.",
      "Pour the shrimp juice, annatto water, and fish sauce into the pot. Bring to a simmer.",
      "Slowly pour in the cornstarch slurry while stirring continuously. Cook until the sauce is thick, smooth, and coats the back of a spoon.",
      "Pour the hot golden sauce over the cooked noodles on the platter.",
      "Garnish: Sprinkle the smoked fish (tinapa) flakes, crushed pork rinds (chicharon), and toasted garlic over the sauce. Arrange boiled shrimp and sliced eggs on top. Sprinkle chopped scallions. Serve warm with calamansi wedges on the side."
    ],
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop",
    tags: ["Noodles", "Seafood", "Salty"],
    culturalBackground: "Pancit Palabok reflects the deep Chinese influence on Filipino cuisine (Pancit is derived from Hokkien 'pian-i-sit' meaning convenient food). The term 'palabok' translates to 'spice' or 'garnish' in Tagalog, highlighting the array of toppings that decorate the golden shrimp-gravy sauce. It is a staple at birthdays, symbolizing long life.",
    variations: [
      "Pancit Malabon: Uses thick round rice noodles, and the sauce is pre-mixed with the noodles along with cabbage and oysters.",
      "Pancit Luglug: A Pampanga version utilizing thicker rice noodles and a larger volume of shrimp gravy."
    ],
    source: "National Commission for Culture and the Arts (NCCA)"
  },
  {
    id: "pandesal",
    name: "Pandesal",
    slug: "pandesal",
    description: "The classic Filipino breakfast bread roll—soft, airy, slightly sweet, and dusted with fine breadcrumbs.",
    category: "Bread & Pastries",
    region: "Nationwide",
    prepTime: 90,
    cookTime: 15,
    totalTime: 105,
    servings: 12,
    difficulty: "Medium",
    ingredients: [
      { name: "All-purpose flour or bread flour", amount: 4, unit: "cups" },
      { name: "Active dry yeast", amount: 2.25, unit: "tsp" },
      { name: "Warm water (or warm milk)", amount: 1.25, unit: "cups" },
      { name: "Granulated white sugar", amount: 0.5, unit: "cup" },
      { name: "Butter or margarine, melted", amount: 4, unit: "tbsp" },
      { name: "Salt", amount: 1, unit: "tsp" },
      { name: "Egg", amount: 1, unit: "piece" },
      { name: "Fine breadcrumbs (for coating)", amount: 0.5, unit: "cup" }
    ],
    instructions: [
      "In a small bowl, dissolve the yeast and 1 teaspoon of sugar in warm water/milk (around 43°C / 110°F). Let stand for 5-10 minutes until frothy.",
      "In a large mixing bowl, combine the flour, remaining sugar, and salt. Make a well in the center and pour in the yeast mixture, melted butter, and beaten egg.",
      "Mix until a soft dough forms. Knead on a lightly floured surface for 8-10 minutes until smooth and elastic. Shape into a ball.",
      "Place dough in a greased bowl, cover with a damp cloth, and let rise in a warm place for 1 hour, or until doubled in size.",
      "Punch down the dough. Divide into 2 equal logs. Roll each log and slice crosswise into individual pieces (about 40g each).",
      "Roll each piece in fine breadcrumbs. Arrange on a baking sheet lined with parchment paper, leaving space between rolls. Cover and let rise for another 20 minutes.",
      "Preheat oven to 175°C (350°F). Bake the pandesal for 15 minutes until the tops are golden brown. Serve hot."
    ],
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop",
    tags: ["Bread", "Baking", "Sweet"],
    culturalBackground: "Pandesal is derived from the Spanish 'pan de sal' (bread of salt). Despite its name, modern Filipino pandesal is sweeter than it is salty. It was introduced during the Spanish colonial period as a cheap alternative to French baguette, originally baked in wood-fired clay ovens (pugon) which gave the rolls a rustic, smoky crust.",
    variations: [
      "Ube Cheese Pandesal: A modern, highly popular variation infusing purple yam into the dough and stuffing it with a melting cheese cube.",
      "Pugon Pandesal: Traditional wood-fired pandesal with a crustier exterior."
    ],
    source: "Philippine Culinary History Project"
  },
  {
    id: "turon",
    name: "Turon",
    slug: "turon",
    description: "Crispy, sweet banana spring rolls: saba bananas and jackfruit dusted in brown sugar, wrapped in lumpia wrappers, and fried until caramelized.",
    category: "Desserts",
    region: "Nationwide",
    prepTime: 15,
    cookTime: 15,
    totalTime: 30,
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { name: "saba bananas, halved lengthwise", amount: 6, unit: "pieces" },
      { name: "Ripe jackfruit (langka) strips", amount: 12, unit: "pieces" },
      { name: "Brown sugar", amount: 0.5, unit: "cup" },
      { name: "Lumpia wrappers (spring roll wrappers)", amount: 12, unit: "pieces" },
      { name: "Water (for sealing wrappers)", amount: 2, unit: "tbsp" },
      { name: "Cooking oil (for deep frying)", amount: 2, unit: "cups" }
    ],
    instructions: [
      "Roll each halved saba banana in brown sugar, coating it thoroughly.",
      "Lay a lumpia wrapper flat. Place a coated banana half in the center, and top it with 1 or 2 strips of sweet jackfruit.",
      "Fold the bottom end of the wrapper over the banana, fold the sides inward, and roll tightly toward the top. Moistened the top edge with a bit of water to seal securely.",
      "Roll the wrapped spring rolls once more in the remaining brown sugar so some sugar sticks to the outside of the wrapper.",
      "Heat cooking oil in a deep pan over medium heat. Fry the rolls in batches.",
      "As they fry, the sugar on the outside will melt and caramelize, coating the wrappers in a shiny, amber glaze. Turn them frequently to distribute the caramel. Cook until golden brown and crispy (about 4-6 minutes). Drain on a metal rack (avoid paper towels as they will stick to the hot caramel) and serve warm."
    ],
    image: "https://images.unsplash.com/photo-1566813768782-b7b5ed9c40fc?w=800&auto=format&fit=crop",
    tags: ["Banana", "Sweet", "Crispy"],
    culturalBackground: "Turon (also called Lumpia de Banana) is a classic street food. The name is borrowed from the Spanish nougat 'turrón,' though the Filipino dish is completely unrelated. It represents the Filipino talent for adapting Chinese spring roll wrappers (lumpia) for sweet ingredients like the native saba banana and jackfruit.",
    variations: [
      "Turon malagkit: Incorporates sticky glutinous rice inside the wrapper alongside the banana.",
      "Cheese Turon: Modern version adding processed cheddar cheese strips for a sweet-salty profile."
    ],
    source: "National Commission for Culture and the Arts (NCCA)"
  },
  {
    id: "arroz-caldo",
    name: "Arroz Caldo",
    slug: "arroz-caldo",
    description: "A hearty rice porridge flavored with ginger, garlic, onion, safflower, and chicken, topped with toasted garlic and scallions.",
    category: "Noodles & Rice",
    region: "Nationwide",
    prepTime: 10,
    cookTime: 35,
    totalTime: 45,
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { name: "Chicken pieces", amount: 500, unit: "g" },
      { name: "Glutinous rice (malagkit)", amount: 1, unit: "cup" },
      { name: "Ginger, cut into thin strips", amount: 2, unit: "tbsp" },
      { name: "Garlic, minced", amount: 6, unit: "cloves" },
      { name: "Onion, chopped", amount: 1, unit: "medium" },
      { name: "Safflower (kasubha) (for yellow color)", amount: 1, unit: "tbsp", substitute: "Pinch of saffron or turmeric" },
      { name: "patis (fish sauce)", amount: 2, unit: "tbsp" },
      { name: "Water or chicken stock", amount: 6, unit: "cups" },
      { name: "Boiled eggs, halved", amount: 2, unit: "pieces" },
      { name: "Scallions, chopped", amount: 0.25, unit: "cup" },
      { name: "calamansi", amount: 4, unit: "pieces" },
      { name: "Cooking oil", amount: 2, unit: "tbsp" }
    ],
    instructions: [
      "Heat oil in a large pot. Fry the minced garlic until golden brown. Remove half of the garlic and set aside for topping.",
      "In the same pot, sauté the ginger and onion until soft and fragrant.",
      "Add the chicken pieces and cook until the outer layers turn white (about 5 minutes).",
      "Pour in the fish sauce and stir-fry for 1 minute.",
      "Add the glutinous rice. Stir to coat the rice grains in the oil and aromatics.",
      "Pour in the water or chicken stock. Bring to a boil, then reduce heat to low, cover, and let simmer for 25-30 minutes, stirring occasionally to prevent the rice from sticking to the bottom, until the rice grains are soft and the soup is thick.",
      "Stir in the safflower (kasubha) to dye the porridge a beautiful yellow. Adjust seasoning with salt if needed.",
      "Ladle into bowls. Top with sliced boiled eggs, toasted garlic, chopped scallions, and serve hot with a squeeze of fresh calamansi juice."
    ],
    image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=800&auto=format&fit=crop",
    tags: ["Chicken", "Soup", "Salty", "Ginger"],
    culturalBackground: "Arroz Caldo means 'hot rice' in Spanish. Despite the Spanish name, it is a direct adaptation of Chinese congee. It was popularized by Chinese-Filipino merchants who sold it in food stalls. The Spanish name was adopted later during colonization. It is traditionally served to individuals recovering from illnesses due to the soothing properties of ginger.",
    variations: [
      "Goto: Rice porridge prepared with beef tripe and offal instead of chicken.",
      "Tokwa't Baboy: A side dish of fried tofu and boiled pork ears in soy-vinegar sauce, traditionally paired with Arroz Caldo."
    ],
    source: "National Museum of the Philippines Culinary Records"
  },
  {
    id: "sagot-gulaman",
    name: "Sago't Gulaman",
    slug: "sagot-gulaman",
    description: "A refreshing, sweet Filipino beverage filled with chewy tapioca pearls and gelatin cubes, sweetened with brown sugar syrup and banana extract.",
    category: "Drinks",
    region: "Nationwide",
    prepTime: 15,
    cookTime: 15,
    totalTime: 30,
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { name: "sago (tapioca pearls), cooked and cooled", amount: 1, unit: "cup" },
      { name: "gulaman (red or green agar-agar gelatin), cooked and cubed", amount: 1, unit: "cup" },
      { name: "Dark brown sugar (for syrup)", amount: 1, unit: "cup" },
      { name: "Water (for syrup)", amount: 1, unit: "cup" },
      { name: "Cold drinking water", amount: 4, unit: "cups" },
      { name: "Banana essence / extract", amount: 1, unit: "tsp" },
      { name: "Crushed ice", amount: 2, unit: "cups" }
    ],
    instructions: [
      "Prepare the brown sugar syrup (arnibal): Combine brown sugar and 1 cup of water in a saucepan over medium heat. Bring to a boil, stirring occasionally, until the sugar is dissolved and the mixture thickens slightly. Stir in the banana essence. Let cool completely.",
      "In a large pitcher, combine the cold water and the cooled sugar syrup. Stir well to dissolve the syrup.",
      "Add the cooked sago pearls and gelatin cubes.",
      "Fill glasses with crushed ice and pour the sweet mixture over the top. Serve cold with a wide straw."
    ],
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&auto=format&fit=crop",
    tags: ["Sweet", "Cold", "Drink"],
    culturalBackground: "Sago't Gulaman is a historic beverage belonging to the 'palamig' (refreshment) family sold in market streets. Using local sago palm starch and agar-agar seaweed gelatin (which is suited to the tropical climate as it does not melt easily), it is a traditional thirst quencher.",
    variations: [
      "Buko Pandan Drink: Utilizes pandan-flavored gelatin, shredded young coconut, and evaporated milk.",
      "Samalamig: General term for colored, sweet drinks sold on roadsides, which can include shredded melon or cantaloupe."
    ],
    source: "Philippine Food Association Cultural Archive"
  },
  {
    id: "lumpiang-shanghai",
    name: "Lumpiang Shanghai",
    slug: "lumpiang-shanghai",
    description: "Crispy, golden spring rolls filled with seasoned minced pork, carrots, and onions, served with a sweet and sour dipping sauce.",
    category: "Snacks & Street Food",
    region: "Nationwide",
    prepTime: 25,
    cookTime: 15,
    totalTime: 40,
    servings: 6,
    difficulty: "Easy",
    ingredients: [
      { name: "Ground pork", amount: 500, unit: "g" },
      { name: "Carrot, finely minced", amount: 0.5, unit: "cup" },
      { name: "Onion, finely minced", amount: 0.5, unit: "cup" },
      { name: "Garlic, minced", amount: 4, unit: "cloves" },
      { name: "Egg", amount: 1, unit: "piece" },
      { name: "Soy sauce", amount: 1.5, unit: "tbsp" },
      { name: "Salt and black pepper", amount: 1, unit: "to taste" },
      { name: "Lumpia wrappers", amount: 20, unit: "pieces" },
      { name: "Cooking oil (for frying)", amount: 2, unit: "cups" },
      { name: "Sweet chili sauce (for serving)", amount: 0.5, unit: "cup" }
    ],
    instructions: [
      "In a bowl, combine ground pork, carrot, onion, garlic, egg, soy sauce, salt, and pepper. Mix thoroughly with your hands.",
      "Lay a wrapper flat. Place 1 to 1.5 tablespoons of meat filling near the edge closest to you. Shape it into a long, thin log.",
      "Roll the wrapper tightly over the filling. Fold the sides in, and continue rolling to the end. Seal with a dab of water.",
      "Using kitchen shears, cut the long rolls into 3 equal pieces (bite-sized rolls).",
      "Heat oil in a pan over medium heat. Deep fry the rolls for 5-7 minutes until golden brown and the pork is fully cooked. Drain on paper towels and serve hot with sweet chili sauce."
    ],
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop",
    tags: ["Pork", "Crispy", "Appetizer"],
    culturalBackground: "Adapted from Chinese spring rolls (lumpia), this dish was localized by using local pork and spices. The 'Shanghai' tag is a nod to its Chinese origins, though the recipe as made in the Philippines is uniquely local. It is the most anticipated dish at Filipino gatherings and parties.",
    variations: [
      "Lumpiang Sariwa (Fresh Spring Rolls): Wrapped in soft crepes, filled with sautéed heart of palm, and topped with peanut gravy.",
      "Lumpiang Ubod: A specialty of Silay, Negros Occidental, utilizing fresh heart of coconut palm as filling."
    ],
    source: "National Commission for Culture and the Arts (NCCA)"
  },
  {
    id: "calamansi-juice",
    name: "Calamansi Juice",
    slug: "calamansi-juice",
    description: "A sweet, tangy, and refreshing citrus drink made from fresh calamansi lime, water, and sugar.",
    category: "Drinks",
    region: "Nationwide",
    prepTime: 10,
    cookTime: 0,
    totalTime: 10,
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { name: "Fresh calamansi fruits", amount: 15, unit: "pieces" },
      { name: "Water", amount: 4, unit: "cups" },
      { name: "Granulated sugar or honey", amount: 0.5, unit: "cup" },
      { name: "Ice cubes", amount: 1, unit: "cup" }
    ],
    instructions: [
      "Cut the top off the calamansi fruits, taking care not to cut into the seeds.",
      "Squeeze the juice through a small strainer into a pitcher to catch the seeds.",
      "Add the sugar or honey and water. Stir vigorously until the sweetener is completely dissolved.",
      "Add ice cubes and serve chilled. Adjust sweetness as desired."
    ],
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop",
    tags: ["Sweet", "Sour", "Cold", "Drink"],
    culturalBackground: "Calamansi is the indigenous lime hybrid of the Philippines. Rich in Vitamin C, Calamansi juice has been prepared for generations as a cooling drink in hot weather and as a warm, honey-infused remedy (hot calamansi) for colds and sore throats.",
    variations: [
      "Hot Calamansi: Served warm with honey instead of cold with ice, used as a traditional cold remedy.",
      "Calamansi Iced Tea: Infused with brewed black tea leaves for an aromatic twist."
    ],
    source: "Bureau of Plant Industry (BPI) Agricultural Archives"
  },
  {
    id: "spanish-bread",
    name: "Spanish Bread",
    slug: "spanish-bread",
    description: "A local bakery favorite—soft bread rolls filled with a sweet mixture of breadcrumbs, butter, and brown sugar.",
    category: "Bread & Pastries",
    region: "Nationwide",
    prepTime: 90,
    cookTime: 15,
    totalTime: 105,
    servings: 10,
    difficulty: "Medium",
    ingredients: [
      { name: "All-purpose flour", amount: 3.25, unit: "cups" },
      { name: "Active dry yeast", amount: 2.25, unit: "tsp" },
      { name: "Warm milk", amount: 0.75, unit: "cup" },
      { name: "Sugar (for dough)", amount: 0.25, unit: "cup" },
      { name: "Egg", amount: 1, unit: "piece" },
      { name: "Melted butter (for dough)", amount: 0.25, unit: "cup" },
      { name: "Salt", amount: 0.5, unit: "tsp" },
      { name: "Softened butter (for filling)", amount: 0.25, unit: "cup" },
      { name: "Brown sugar (for filling)", amount: 0.5, unit: "cup" },
      { name: "Breadcrumbs (for filling & coating)", amount: 0.75, unit: "cup" }
    ],
    instructions: [
      "Activate yeast: Dissolve yeast and 1 teaspoon of sugar in warm milk. Let sit for 5-10 minutes until foamy.",
      "Make the dough: Combine flour, sugar, and salt in a bowl. Pour in the yeast mixture, melted butter, and egg. Knead until smooth (about 8-10 minutes). Let rise covered in a warm place for 1 hour.",
      "Make the sweet filling: Mix the softened butter, brown sugar, and 1/2 cup of breadcrumbs in a bowl until it forms a spreadable paste.",
      "Divide the risen dough into 10 equal balls. Roll each ball with a rolling pin into an oval sheet.",
      "Spread 1 tablespoon of the sweet filling onto each dough sheet. Roll the sheet diagonally to form a log with pointed ends.",
      "Roll the log in the remaining breadcrumbs. Arrange on a greased baking sheet. Let rise for 20 minutes.",
      "Bake at 175°C (350°F) for 15 minutes until lightly browned. Serve warm for afternoon snack (merienda) with coffee or hot tsokolate."
    ],
    image: "https://images.unsplash.com/photo-1587248721545-cf40d1c81ef4?w=800&auto=format&fit=crop",
    tags: ["Bread", "Sweet", "Baking"],
    culturalBackground: "Spanish Bread is a staple of 'panaderias' (local bakeries) across the Philippines. Despite its name, it is a purely Filipino creation developed during the American colonial era, distinct from any breads in Spain. It is traditionally eaten as 'merienda' (afternoon snack).",
    variations: [
      "Cheese Spanish Bread: Incorporates grated cheddar cheese into the sweet breadcrumb filling.",
      "Coconut Spanish Bread: Adds grated sweetened coconut meat to the filling."
    ],
    source: "Philippine Panaderia Heritage Records"
  },
  {
    id: "ube-halaya",
    name: "Ube Halaya",
    slug: "ube-halaya",
    description: "A rich, creamy dessert jam made from boiled and grated purple yam, condensed milk, evaporated milk, and butter.",
    category: "Desserts",
    region: "Nationwide",
    prepTime: 20,
    cookTime: 45,
    totalTime: 65,
    servings: 8,
    difficulty: "Medium",
    ingredients: [
      { name: "Purple yam (ube), boiled and grated", amount: 1, unit: "kg", substitute: "Frozen grated ube" },
      { name: "Sweetened condensed milk (1 can)", amount: 390, unit: "g" },
      { name: "Evaporated milk (1 can)", amount: 370, unit: "ml" },
      { name: "gata (coconut cream)", amount: 1, unit: "cup" },
      { name: "Butter or margarine", amount: 0.5, unit: "cup" },
      { name: "Sugar", amount: 0.25, unit: "cup" },
      { name: "Latik (coconut milk curd solids, for garnish)", amount: 2, unit: "tbsp" }
    ],
    instructions: [
      "In a deep, heavy-bottomed pan, melt the butter over medium heat.",
      "Pour in the condensed milk, evaporated milk, and coconut cream. Stir to combine.",
      "Add the grated purple yam and sugar. Stir thoroughly to distribute.",
      "Lower the heat to low. **CRITICAL STEP**: Cook the mixture for 40-45 minutes, stirring constantly with a wooden spoon to prevent burning at the bottom.",
      "Once the mixture thickens and begins to pull away from the sides of the pan (forming a sticky paste), transfer it into greased molds.",
      "Smooth the top with a spatula. Let cool, then refrigerate. Top with toasted coconut curds (latik) before serving."
    ],
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&auto=format&fit=crop",
    tags: ["Ube", "Sweet", "Dessert"],
    culturalBackground: "Ube Halaya is derived from 'haláya,' a Spanish-Tagalog term for jelly or jam. Purple yam is indigenous to the Philippine islands. The labor-intensive process of constant stirring has traditionally made Ube Halaya a collaborative family effort during Christmas and town fiestas.",
    variations: [
      "Ube Macapuno Halaya: Layered or mixed with sweetened young coconut sport.",
      "Ube Truffles: Ransomed halaya rolled into bite-sized balls and coated in milk powder."
    ],
    source: "National Commission for Culture and the Arts (NCCA)"
  }
];
