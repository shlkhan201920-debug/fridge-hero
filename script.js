// API Key definition as requested
const GEMINI_API_KEY = "AQ.Ab8RN6Ib-bhGaRCFSY-XgteJbBsu2sOdXEqq3a5iI6cek4UZ6A";

// Emoji dictionary for dynamic matching
const emojiDict = {
  // Dairy & Eggs
  "egg": "🥚", "eggs": "🥚", "egg white": "🥚", "egg yolk": "🥚",
  "milk": "🥛", "cream": "🥛", "dairy": "🥛", "yogurt": "🥛", "yoghurt": "🥛",
  "cheese": "🧀", "cheddar": "🧀", "mozzarella": "🧀", "parmesan": "🧀", "paneer": "🧀",
  "butter": "🧈", "margarine": "🧈",
  
  // Bakery & Grains
  "bread": "🍞", "toast": "🍞", "loaf": "🍞", "bagel": "🥯", "croissant": "🥐",
  "bun": "🍔", "tortilla": "🫓", "naan": "🫓", "pita": "🫓",
  "rice": "🍚", "grain": "🌾", "wheat": "🌾", "flour": "🌾",
  "pasta": "🍝", "noodle": "🍝", "noodles": "🍝", "spaghetti": "🍝",
  "oat": "🥣", "oats": "🥣", "oatmeal": "🥣",
  
  // Meat & Proteins
  "chicken": "🍗", "poultry": "🍗", "turkey": "🍗", "wing": "🍗",
  "beef": "🥩", "steak": "🥩", "meat": "🥩", "pork": "🥩", "lamb": "🥩", "mutton": "🥩",
  "bacon": "🥓", "ham": "🥓", "prosciutto": "🥓",
  "sausage": "🌭", "pepperoni": "🌭",
  "fish": "🐟", "salmon": "🐟", "tuna": "🐟", "cod": "🐟",
  "shrimp": "🍤", "prawn": "🍤", "crab": "🦀", "lobster": "🦞", "seafood": "🍤",
  "tofu": "⬜", "soy": "🫘",
  
  // Fruits
  "apple": "🍎", "apples": "🍎",
  "banana": "🍌", "bananas": "🍌",
  "lemon": "🍋", "lime": "🍋", "citrus": "🍋",
  "orange": "🍊", "clementine": "🍊", "mandarin": "🍊",
  "strawberry": "🍓", "strawberries": "🍓", "berry": "🍓", "berries": "🍓", "blueberry": "🫐", "blueberries": "🫐", "raspberry": "🍓",
  "avocado": "🥑", "avocados": "🥑",
  "tomato": "🍅", "tomatoes": "🍅",
  "pineapple": "🍍", "mango": "🥭", "peach": "🍑", "pear": "🍐", "cherry": "🍒", "grapes": "🍇", "watermelon": "🍉", "melon": "🍈",
  
  // Vegetables
  "potato": "🥔", "potatoes": "🥔", "sweet potato": "🥔",
  "carrot": "🥕", "carrots": "🥕",
  "onion": "🧅", "onions": "🧅", "shallot": "🧅", "scallion": "🧅",
  "garlic": "🧄", "ginger": "🫚",
  "lettuce": "🥬", "salad": "🥬", "spinach": "🥬", "cabbage": "🥬", "kale": "🥬",
  "pepper": "🫑", "peppers": "🫑", "chili": "🌶️", "chilli": "🌶️", "chillies": "🌶️", "jalapeno": "🌶️",
  "corn": "🌽", "maize": "🌽",
  "broccoli": "🥦", "cauliflower": "🥦",
  "mushroom": "🍄", "mushrooms": "🍄",
  "cucumber": "🥒", "cucumbers": "🥒",
  "eggplant": "🍆", "aubergine": "🍆",
  "pumpkin": "🎃", "squash": "🎃",
  "pea": "🫛", "peas": "🫛", "bean": "🫘", "beans": "🫘", "lentils": "🫘",
  
  // Nuts, Seeds & Spreads
  "peanut": "🥜", "peanuts": "🥜", "nut": "🥜", "nuts": "🥜", "almond": "🌰", "cashew": "🌰", "walnut": "🌰",
  "peanut butter": "🥜", "jam": "🍯", "jelly": "🍯", "honey": "🍯", "maple syrup": "🍯",
  "chocolate": "🍫", "cocoa": "🍫", "nutella": "🍫",
  "oil": "🫗", "olive": "🫒", "coconut": "🥥",
  
  // Condiments & Spices
  "salt": "🧂", "sugar": "🧂", "pepper powder": "🧂", "cinnamon": "🧂", "herb": "🌿", "herbs": "🌿",
  "sauce": "🥫", "ketchup": "🥫", "mustard": "🥫", "mayo": "🥫", "mayonnaise": "🥫", "soy sauce": "🍶",
  
  // Drinks
  "water": "💧", "juice": "🧃", "coffee": "☕", "tea": "🍵", "beer": "🍺", "wine": "🍷"
};

// Fallback ingredient emojis list to rotate if no match
const fallbackEmojis = ["🍽️", "🍳", "🥣", "👨‍🍳", "👩‍🍳", "🥗", "🥘", "🍲", "🍴"];

// Function to select an emoji based on text input
function getEmojiForIngredient(text, index) {
  const cleanText = text.toLowerCase().trim();
  if (!cleanText) return "";

  // 1. Exact match check
  if (emojiDict[cleanText]) {
    return emojiDict[cleanText];
  }

  // 2. Substring matching: e.g. "red onion" matches "onion"
  const words = cleanText.split(/\s+/);
  for (const word of words) {
    if (emojiDict[word]) {
      return emojiDict[word];
    }
  }

  // 3. Partial check: e.g. "peanuts" matches "peanut"
  for (const key in emojiDict) {
    if (cleanText.includes(key) || key.includes(cleanText)) {
      return emojiDict[key];
    }
  }

  // 4. Fallback based on index (so they are stable but diverse)
  return fallbackEmojis[index % fallbackEmojis.length];
}

// Set up event listeners when the document is ready
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("fridgeForm");
  const inputs = [
    document.getElementById("ingredient1"),
    document.getElementById("ingredient2"),
    document.getElementById("ingredient3")
  ];
  const emojiBadges = [
    document.getElementById("emojiBadge1"),
    document.getElementById("emojiBadge2"),
    document.getElementById("emojiBadge3")
  ];
  const btnCook = document.getElementById("btnCook");
  const btnCookText = document.getElementById("btnCookText");
  const loaderContainer = document.getElementById("loaderContainer");
  const errorBox = document.getElementById("errorBox");
  const recipeCard = document.getElementById("recipeCard");
  const dishNameEl = document.getElementById("dishName");
  const step1TextEl = document.getElementById("step1Text");
  const step2TextEl = document.getElementById("step2Text");
  const step3TextEl = document.getElementById("step3Text");
  const servingTipTextEl = document.getElementById("servingTipText");
  const btnReset = document.getElementById("btnReset");

  // Track keyup events to update emoji badge dynamically
  inputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      const text = input.value;
      const emoji = getEmojiForIngredient(text, index);
      emojiBadges[index].textContent = emoji;
      
      // Add a small scale animation to the badge when updated
      emojiBadges[index].style.transform = "scale(1.3)";
      setTimeout(() => {
        emojiBadges[index].style.transform = "scale(1)";
      }, 200);
    });
  });

  // Handle Form Submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const ing1 = inputs[0].value.trim();
    const ing2 = inputs[1].value.trim();
    const ing3 = inputs[2].value.trim();

    // Basic validation
    if (!ing1 || !ing2 || !ing3) {
      showError("Please enter all 3 ingredients to start the magic!");
      return;
    }

    // Prepare state for API Call
    hideError();
    recipeCard.classList.remove("visible");
    setTimeout(() => { recipeCard.style.display = "none"; }, 500);

    // Disable inputs & Cook button
    inputs.forEach(input => input.disabled = true);
    btnCook.disabled = true;
    btnCookText.textContent = "Cooking...";
    loaderContainer.classList.add("visible");

    // Call Google Gemini 2.5 Flash via REST API
    try {
      const recipe = await fetchRecipeFromGemini(ing1, ing2, ing3);
      
      // Hide loader
      loaderContainer.classList.remove("visible");
      
      // Populate elements
      dishNameEl.textContent = recipe.dishName;
      step1TextEl.textContent = recipe.step1;
      step2TextEl.textContent = recipe.step2;
      step3TextEl.textContent = recipe.step3;
      servingTipTextEl.textContent = recipe.servingTip;

      // Show recipe card
      recipeCard.style.display = "block";
      // Small timeout to allow display: block to apply before adding class for transition
      setTimeout(() => {
        recipeCard.classList.add("visible");
        recipeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);

    } catch (err) {
      console.error(err);
      loaderContainer.classList.remove("visible");
      showError(`Oops! The kitchen encountered an error: ${err.message || 'Please check your connection and try again.'}`);
      // Re-enable form
      inputs.forEach(input => input.disabled = false);
      btnCook.disabled = false;
      btnCookText.textContent = "Cook Magic";
    }
  });

  // Handle Reset button
  btnReset.addEventListener("click", () => {
    // Clear values
    inputs.forEach((input, index) => {
      input.value = "";
      input.disabled = false;
      emojiBadges[index].textContent = "";
    });

    // Reset button state
    btnCook.disabled = false;
    btnCookText.textContent = "Cook Magic";

    // Hide cards and errors
    recipeCard.classList.remove("visible");
    setTimeout(() => { recipeCard.style.display = "none"; }, 500);
    hideError();

    // Scroll back to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Display error helper
  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.add("visible");
    errorBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Hide error helper
  function hideError() {
    errorBox.classList.remove("visible");
  }

  // Fetch recipe function using fetch REST API
  async function fetchRecipeFromGemini(ing1, ing2, ing3) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    
    const promptText = `I have these 3 ingredients : ${ing1}, ${ing2}, ${ing3}. Suggest one creative fancy dish name and give me exactly 3 simple cooking steps and a serving tip.
format:
Dish Name: ...
Step 1: ...
Step 2: ...
Step 3: ...
Serving Tip: ...`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: promptText
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error("No recipe response returned from the API.");
    }

    return parseRecipe(text);
  }

  // Parse Recipe response helper
  function parseRecipe(text) {
    // Remove markdown highlights/formatting
    const cleanText = text.replace(/\*\*/g, "").replace(/###/g, "").trim();
    
    let dishName = "";
    let step1 = "";
    let step2 = "";
    let step3 = "";
    let servingTip = "";

    const lines = cleanText.split("\n");
    for (let line of lines) {
      line = line.trim();
      const lowerLine = line.toLowerCase();

      if (lowerLine.startsWith("dish name:")) {
        dishName = line.substring(10).trim();
      } else if (lowerLine.startsWith("step 1:")) {
        step1 = line.substring(7).trim();
      } else if (lowerLine.startsWith("step 2:")) {
        step2 = line.substring(7).trim();
      } else if (lowerLine.startsWith("step 3:")) {
        step3 = line.substring(7).trim();
      } else if (lowerLine.startsWith("serving tip:")) {
        servingTip = line.substring(12).trim();
      }
    }

    // Regular expression fallbacks in case split by line leaves empty fields
    if (!dishName) {
      const match = cleanText.match(/Dish Name:\s*([^\n]+)/i);
      if (match) dishName = match[1].trim();
    }
    if (!step1) {
      const match = cleanText.match(/Step 1:\s*([^\n]+)/i);
      if (match) step1 = match[1].trim();
    }
    if (!step2) {
      const match = cleanText.match(/Step 2:\s*([^\n]+)/i);
      if (match) step2 = match[1].trim();
    }
    if (!step3) {
      const match = cleanText.match(/Step 3:\s*([^\n]+)/i);
      if (match) step3 = match[1].trim();
    }
    if (!servingTip) {
      const match = cleanText.match(/Serving Tip:\s*([^\n]+)/i);
      if (match) servingTip = match[1].trim();
    }

    // Default fallbacks if parsing failed completely
    return {
      dishName: dishName || "Gourmet Chef's Choice",
      step1: step1 || "Combine your ingredients in a mixing bowl.",
      step2: step2 || "Pan-fry or bake the mixture until golden and cooked through.",
      step3: step3 || "Plate carefully and season to your preference.",
      servingTip: servingTip || "Best enjoyed immediately while hot!"
    };
  }
});
