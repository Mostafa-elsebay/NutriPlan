// ============================================================
// Product
// ============================================================
export function displayProducts(products, productsGrid, productsCount) {
  productsCount.textContent = `${products.length} products found`;

  productsGrid.innerHTML = "";
  if (products.length === 0) {
    productsGrid.innerHTML = `
    <div
      class="flex flex-col items-center justify-center text-center w-full pt-20"
      style="grid-column: 1 / -1;"
    >

      <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
        <i class="fa-solid fa-box-open text-4xl text-gray-400"></i>
      </div>

      <h3 class="text-2xl font-semibold text-gray-700 mb-2">
        No products to display
      </h3>

      <p class="text-lg text-gray-400">
        Search for a product or browse by category
      </p>

    </div>
  `;

    productsCount.textContent = "Search for products to see results";
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("div");

    card.className =
      "product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";

    card.dataset.barcode = product.barcode || "";

    const grade = product.nutritionGrade?.toUpperCase() || "UNKNOWN";

    const gradeColors = {
      A: "#00c950",
      B: "#7ccf00",
      C: "#f0b100",
      D: "#ff6900",
      E: "#fb2c36",
      UNKNOWN: "#99a1af",
    };

    const gradeColor = gradeColors[grade] || gradeColors.UNKNOWN;

    const novaBadge = product.novaGroup
      ? `
        <div
          class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
        >
          ${product.novaGroup}
        </div>
      `
      : "";

    card.innerHTML = `
      <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">

        <img
          class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
          src="${product.image || ""}"
          alt="${product.name || "Product"}"
          loading="lazy"
        >

        <div
          class="absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded uppercase"
          style="background-color: ${gradeColor}"
        >
          Nutri-Score ${grade}
        </div>

        ${novaBadge}

      </div>

      <div class="p-4">

        <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
          ${product.brand || "Unknown Brand"}
        </p>

        <h3
          class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
        >
          ${product.name || "Unknown Product"}
        </h3>

        <div class="grid grid-cols-4 gap-1 text-center">

          <div class="bg-emerald-50 rounded p-1.5">
            <p class="text-xs font-bold text-emerald-700">
              ${Number(product.nutrients?.protein ?? 0).toFixed(1)}g
            </p>
            <p class="text-[10px] text-gray-500">Protein</p>
          </div>

          <div class="bg-blue-50 rounded p-1.5">
            <p class="text-xs font-bold text-blue-700">
              ${Number(product.nutrients?.carbs ?? 0).toFixed(1)}g
            </p>
            <p class="text-[10px] text-gray-500">Carbs</p>
          </div>

          <div class="bg-purple-50 rounded p-1.5">
            <p class="text-xs font-bold text-purple-700">
              ${Number(product.nutrients?.fat ?? 0).toFixed(1)}g
            </p>
            <p class="text-[10px] text-gray-500">Fat</p>
          </div>

          <div class="bg-orange-50 rounded p-1.5">
            <p class="text-xs font-bold text-orange-700">
              ${Number(product.nutrients?.sugar ?? 0).toFixed(1)}g
            </p>
            <p class="text-[10px] text-gray-500">Sugar</p>
          </div>

        </div>

      </div>
    `;

    productsGrid.appendChild(card);
  });
}
// ============================================================
// Product Barcode
// ============================================================

export function displayBarcodeProduct(product, productsGrid, productsCount) {
  productsGrid.innerHTML = "";

  productsCount.textContent = "1 product found";

  const card = document.createElement("div");

  card.className =
    "product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";

  card.dataset.barcode = product.barcode || "";

  const grade = product.nutritionGrade?.toUpperCase() || "UNKNOWN";

  const gradeColors = {
    A: "#00c950",
    B: "#7ccf00",
    C: "#f0b100",
    D: "#ff6900",
    E: "#fb2c36",
    UNKNOWN: "#99a1af",
  };

  const gradeColor = gradeColors[grade] || gradeColors.UNKNOWN;

  const novaBadge = product.novaGroup
    ? `
      <div
        class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
      >
        ${product.novaGroup}
      </div>
    `
    : "";

  card.innerHTML = `
    <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">

      <img
        class="w-full h-full object-contain"
        src="${product.image || ""}"
        alt="${product.name || "Product"}"
      >

      <div
        class="absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded uppercase"
        style="background-color: ${gradeColor}"
      >
        Nutri-Score ${grade}
      </div>

      ${novaBadge}

    </div>

    <div class="p-4">

      <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
        ${product.brand || "Unknown Brand"}
      </p>

      <h3 class="font-bold text-gray-900 mb-2">
        ${product.name || "Unknown Product"}
      </h3>

      <div class="grid grid-cols-4 gap-1 text-center">

        <div class="bg-emerald-50 rounded p-1.5">
          <p class="text-xs font-bold text-emerald-700">
            ${Number(product.nutrients?.protein ?? 0).toFixed(1)}g
          </p>
          <p class="text-[10px] text-gray-500">Protein</p>
        </div>

        <div class="bg-blue-50 rounded p-1.5">
          <p class="text-xs font-bold text-blue-700">
            ${Number(product.nutrients?.carbs ?? 0).toFixed(1)}g
          </p>
          <p class="text-[10px] text-gray-500">Carbs</p>
        </div>

        <div class="bg-purple-50 rounded p-1.5">
          <p class="text-xs font-bold text-purple-700">
            ${Number(product.nutrients?.fat ?? 0).toFixed(1)}g
          </p>
          <p class="text-[10px] text-gray-500">Fat</p>
        </div>

        <div class="bg-orange-50 rounded p-1.5">
          <p class="text-xs font-bold text-orange-700">
            ${Number(product.nutrients?.sugar ?? 0).toFixed(1)}g
          </p>
          <p class="text-[10px] text-gray-500">Sugar</p>
        </div>

      </div>

    </div>
  `;

  productsGrid.appendChild(card);
}

// ============================================================
// Product Categories
// ============================================================

export function displayProductCategories(categories, productCategories) {
  productCategories.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");

    button.className =
      "product-category-btn px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all";

    button.dataset.category = category.id;

    button.innerHTML = `
      <i class="fa-solid fa-utensils mr-1.5"></i>
      ${category.name}
    `;

    productCategories.appendChild(button);
  });
}

// ============================================================
// Meal Categories
// ============================================================

export function displayMealCategories(categories, categoriesGrid) {
  categoriesGrid.innerHTML = "";

  const categoryStyles = {
    Beef: {
      icon: "fa-drumstick-bite",
      color: "#ff4757",
      background: "#fff1f2",
      border: "#fecdd3",
    },

    Chicken: {
      icon: "fa-drumstick-bite",
      color: "#ff9500",
      background: "#fff7ed",
      border: "#fed7aa",
    },

    Dessert: {
      icon: "fa-cake-candles",
      color: "#ff4f9a",
      background: "#fdf2f8",
      border: "#fbcfe8",
    },

    Lamb: {
      icon: "fa-drumstick-bite",
      color: "#ff9500",
      background: "#fff7ed",
      border: "#fed7aa",
    },

    Miscellaneous: {
      icon: "fa-bowl-food",
      color: "#7c8aa5",
      background: "#f8fafc",
      border: "#dbe3ec",
    },

    Pasta: {
      icon: "fa-bowl-food",
      color: "#ffb000",
      background: "#fffbeb",
      border: "#fde68a",
    },

    Pork: {
      icon: "fa-bacon",
      color: "#ff4757",
      background: "#fff1f2",
      border: "#fecdd3",
    },

    Seafood: {
      icon: "fa-fish",
      color: "#2196f3",
      background: "#eff8ff",
      border: "#bae6fd",
    },

    Side: {
      icon: "fa-bowl-food",
      color: "#00b96b",
      background: "#ecfdf5",
      border: "#a7f3d0",
    },

    Starter: {
      icon: "fa-utensils",
      color: "#00b8c8",
      background: "#ecfeff",
      border: "#a5f3fc",
    },

    Vegan: {
      icon: "fa-leaf",
      color: "#00c853",
      background: "#ecfdf5",
      border: "#a7f3d0",
    },

    Vegetarian: {
      icon: "fa-seedling",
      color: "#65c900",
      background: "#f7fee7",
      border: "#d9f99d",
    },

    Breakfast: {
      icon: "fa-egg",
      color: "#ffb000",
      background: "#fffbeb",
      border: "#fde68a",
    },

    Goat: {
      icon: "fa-drumstick-bite",
      color: "#ff9500",
      background: "#fff7ed",
      border: "#fed7aa",
    },
  };

  categories.forEach((category) => {
    const style = categoryStyles[category.name] || {
      icon: "fa-utensils",
      color: "#00c853",
      background: "#ecfdf5",
      border: "#a7f3d0",
    };

    const card = document.createElement("div");

    card.className =
      "category-card rounded-xl p-3 cursor-pointer transition-all group hover:shadow-md";

    card.dataset.category = category.name;

    card.style.backgroundColor = style.background;
    card.style.border = `1px solid ${style.border}`;

    card.innerHTML = `
      <div class="flex items-center gap-2.5">

        <div
          class="text-white w-9 h-9 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
          style="background-color: ${style.color}"
        >
          <i class="fa-solid ${style.icon}"></i>
        </div>

        <div>
          <h3 class="text-sm font-bold text-gray-900">
            ${category.name}
          </h3>
        </div>

      </div>
    `;

    categoriesGrid.appendChild(card);
  });
}

// ============================================================
// Meal Recipes
// ============================================================

export function displayMeals(meals, recipesGrid) {
  recipesGrid.innerHTML = "";

  if (!meals || meals.length === 0) {
    recipesGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center text-center py-16">

        <div
          class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6"
        >
          <i class="fa-solid fa-magnifying-glass text-4xl text-gray-400"></i>
        </div>

        <h3 class="text-2xl font-semibold text-gray-600 mb-2">
          No recipes found.
        </h3>

        <p class="text-lg text-gray-400">
          Try a different search term.
        </p>

      </div>
    `;

    return;
  }

  meals.forEach((meal) => {
    const card = document.createElement("div");
    card.className =
      "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";

    card.dataset.mealId = meal.id;

    card.innerHTML = `
      <div class="relative h-48 overflow-hidden">

        <img
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src="${meal.thumbnail || ""}"
          alt="${meal.name || "Meal"}"
          loading="lazy"
        />

        <div class="absolute bottom-3 left-3 flex gap-2">

          <span
            class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
          >
            ${meal.category || "Unknown"}
          </span>

          <span
            class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
          >
            ${meal.area || "Unknown"}
          </span>

        </div>
      </div>

      <div class="p-4">

        <h3
          class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
        >
          ${meal.name || "Unknown Meal"}
        </h3>

        <p class="text-xs text-gray-600 mb-3 line-clamp-2">
          Delicious recipe to try!
        </p>

        <div class="flex items-center justify-between text-xs">

          <span class="font-semibold text-gray-900">
            <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
            ${meal.category || "Unknown"}
          </span>

          <span class="font-semibold text-gray-500">
            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
            ${meal.area || "Unknown"}
          </span>

        </div>

      </div>
    `;

    recipesGrid.appendChild(card);
  });
}

// ============================================================
// Meal Areas country 
// ============================================================

export function displayMealAreas(areas, areasContainer) {
  areasContainer.innerHTML = "";
  const allButton = document.createElement("button");

  allButton.className =
    "meal-area-btn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all";

  allButton.dataset.area = "";
  allButton.textContent = "All Cuisines";
  areasContainer.appendChild(allButton);

  areas.forEach((area) => {
    const button = document.createElement("button");
    button.className =
      "meal-area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all";
    button.dataset.area = area.name;
    button.textContent = area.name;
    areasContainer.appendChild(button);
  });
}
// ============================================================
// Random Meals
// ============================================================

export function displayRandomMeals(meals, recipesGrid) {
  recipesGrid.innerHTML = "";

  meals.forEach((meal) => {
    const card = document.createElement("div");

    card.className =
      "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";

    card.dataset.mealId = meal.id;

    card.innerHTML = `
      <div class="relative h-48 overflow-hidden">

        <img
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src="${meal.thumbnail || ""}"
          alt="${meal.name || "Meal"}"
          loading="lazy"
        />

        <div class="absolute bottom-3 left-3 flex gap-2">

          <span
            class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
          >
            ${meal.category || "Unknown"}
          </span>

          <span
            class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
          >
            ${meal.area || "Unknown"}
          </span>

        </div>

      </div>

      <div class="p-4">

        <h3
          class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
        >
          ${meal.name || "Unknown Meal"}
        </h3>

        <p class="text-xs text-gray-600 mb-3 line-clamp-2">
          Delicious recipe to try!
        </p>

        <div class="flex items-center justify-between text-xs">

          <span class="font-semibold text-gray-900">
            <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
            ${meal.category || "Unknown"}
          </span>

          <span class="font-semibold text-gray-500">
            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
            ${meal.area || "Unknown"}
          </span>

        </div>

      </div>
    `;

    recipesGrid.appendChild(card);
  });
}

export function displayMealDetails(meal, mealDetails) {
  const image = mealDetails.querySelector("img");
  if (image) {
    image.src = meal.thumbnail || "";
    image.alt = meal.name || "Meal";
  }
  const title = mealDetails.querySelector("h1");

  if (title) {
    title.textContent = meal.name || "Unknown Meal";
  }

  const badges = mealDetails.querySelectorAll(
    ".absolute.bottom-0 .flex.items-center.gap-3 span",
  );

  const badgeValues = [meal.category, meal.area, meal.tags?.[0]];
  badges.forEach((badge, index) => {
    if (badge) {
      badge.textContent = badgeValues[index] || "";
    }
  });
  const ingredientContainer = [...mealDetails.querySelectorAll("h2")]
    .find((h2) => h2.textContent.includes("Ingredients"))
    ?.closest(".bg-white");

  if (ingredientContainer) {
    const ingredientGrid = ingredientContainer.querySelector(
      ".grid.grid-cols-1.md\\:grid-cols-2",
    );

    if (ingredientGrid) {
      ingredientGrid.innerHTML = "";

      meal.ingredients?.forEach((item) => {
        const ingredient = document.createElement("div");
        ingredient.className =
          "flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors";

        ingredient.innerHTML = `
          <input
            type="checkbox"
            class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
          />

          <span class="text-gray-700">
            <span class="font-medium text-gray-900">
              ${item.measure || ""}
            </span>
            ${item.ingredient || ""}
          </span>
        `;

        ingredientGrid.appendChild(ingredient);
      });
    }
  }

  const instructionTitle = [...mealDetails.querySelectorAll("h2")].find((h2) =>
    h2.textContent.includes("Instructions"),
  );

  if (instructionTitle) {
    const instructionsContainer = instructionTitle.closest(".bg-white");

    const instructionsList = instructionsContainer?.querySelector(".space-y-4");

    if (instructionsList) {
      instructionsList.innerHTML = "";

      meal.instructions?.forEach((instruction, index) => {
        const step = document.createElement("div");

        step.className =
          "flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors";

        step.innerHTML = `
          <div
            class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
          >
            ${index + 1}
          </div>

          <p class="text-gray-700 leading-relaxed pt-2">
            ${instruction}
          </p>
        `;

        instructionsList.appendChild(step);
      });
    }
  }

  const videoIframe = mealDetails.querySelector("iframe");

  if (videoIframe) {
    const videoSection = videoIframe.closest(".bg-white");

    if (meal.youtube && videoSection) {
      try {
        const videoId = new URL(meal.youtube).searchParams.get("v");

        if (videoId) {
          videoIframe.src = `https://www.youtube.com/embed/${videoId}`;

          videoSection.classList.remove("hidden");
        } else {
          videoIframe.src = "";
          videoSection.classList.add("hidden");
        }
      } catch {
        videoIframe.src = "";
        videoSection.classList.add("hidden");
      }
    } else if (videoSection) {
      videoIframe.src = "";
      videoSection.classList.add("hidden");
    }
  }
}
// ============================================================
// Nutrition Display Carb ,protein...
// ============================================================

export function displayNutritionFacts(nutrition, nutritionContainer) {
  const caloriesElement = nutritionContainer.querySelector(
    ".text-4xl.font-bold.text-emerald-600",
  );

  if (caloriesElement) {
    caloriesElement.textContent = nutrition.calories ?? 0;
  }

  const totalCaloriesElement = [
    ...nutritionContainer.querySelectorAll("p"),
  ].find((p) => p.textContent.includes("Total:"));

  if (totalCaloriesElement) {
    totalCaloriesElement.textContent = `Total: ${nutrition.totalCalories ?? 0} cal`;
  }

  const nutritionValues = {
    Protein: nutrition.protein,
    Carbs: nutrition.carbs,
    Fat: nutrition.fat,
    Fiber: nutrition.fiber,
    Sugar: nutrition.sugar,
  };

  const rows = nutritionContainer.querySelectorAll(
    ".flex.items-center.justify-between",
  );

  rows.forEach((row) => {
    const label = row.querySelector(".text-gray-700");
    const value = row.querySelector(".font-bold.text-gray-900");

    if (!label || !value) return;

    const name = label.textContent.trim();
    const nutritionValue = nutritionValues[name];

    if (nutritionValue !== undefined) {
      value.textContent = `${nutritionValue ?? 0}g`;
    }
  });

  const progressBars = nutritionContainer.querySelectorAll(
    ".w-full.bg-gray-100 > div",
  );

  const progressValues = [
    nutrition.protein,
    nutrition.carbs,
    nutrition.fat,
    nutrition.fiber,
    nutrition.sugar,
  ];

  progressBars.forEach((bar, index) => {
    const value = progressValues[index];

    if (value !== undefined) {
      const percentage = Math.min(Math.max(value, 0), 100);

      bar.style.width = `${percentage}%`;
    }
  });

  const vitaminsTitle = [...nutritionContainer.querySelectorAll("h3")].find(
    (h3) => h3.textContent.includes("Vitamins & Minerals"),
  );

  if (vitaminsTitle) {
    vitaminsTitle.textContent = "Cholesterol & Sodium";

    const grid = vitaminsTitle.parentElement.querySelector(".grid");

    if (grid) {
      grid.innerHTML = `
        <div class="flex justify-between">
          <span class="text-gray-600">Cholesterol</span>
          <span class="font-medium">
            ${nutrition.cholesterol ?? 0} mg
          </span>
        </div>

        <div class="flex justify-between">
          <span class="text-gray-600">Sodium</span>
          <span class="font-medium">
            ${nutrition.sodium ?? 0} mg
          </span>
        </div>
      `;
    }
  }
}

// ============================================================
// Loading Nutrition
// ============================================================

export function showNutritionLoading(nutritionContainer) {
  const oldLoading = nutritionContainer.querySelector(".nutrition-loading");
  if (oldLoading) {
    oldLoading.remove();
  }

  const loading = document.createElement("div");

  loading.className =
    "nutrition-loading absolute inset-0 bg-white rounded-2xl flex items-center justify-center z-10";

  loading.innerHTML = `
    <div class="text-center">

      <div
        class="w-14 h-14 mx-auto mb-5 bg-emerald-100 rounded-full flex items-center justify-center"
      >
        <i class="fa-solid fa-calculator text-2xl text-emerald-500"></i>
      </div>

      <p class="text-xl font-semibold text-gray-700">
        Calculating Nutrition
      </p>

      <p class="text-lg text-gray-400 mt-2">
        Analyzing ingredients...
      </p>

      <div class="flex items-center justify-center gap-1 mt-5">

        <div
          class="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce"
        ></div>

        <div
          class="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce"
          style="animation-delay: 150ms"
        ></div>

        <div
          class="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce"
          style="animation-delay: 300ms"
        ></div>

      </div>

    </div>
  `;

  nutritionContainer.classList.add("relative");
  nutritionContainer.appendChild(loading);
  return loading;
}

// ============================================================
// Food Log
// ============================================================

export function displayLoggedMeal(meal, loggedItemsList) {
  const emptyState = loggedItemsList.querySelector(".text-center");

  if (emptyState) {
    emptyState.remove();
  }

  const mealElement = document.createElement("div");

  mealElement.className =
    "flex items-center justify-between p-4 bg-gray-50 rounded-xl";

  mealElement.innerHTML = `
    <div class="flex items-center gap-4">

      <img
        src="${meal.thumbnail}"
        alt="${meal.name}"
        class="w-14 h-14 rounded-xl object-cover"
      />

      <div>
        <h5 class="font-semibold text-gray-900">
          ${meal.name}
        </h5>

        <p class="text-sm text-gray-500">
          ${meal.servings} servings
        </p>
      </div>

    </div>

    <div class="text-right">

      <p class="font-bold text-gray-900">
        ${meal.calories} kcal
      </p>

      <p class="text-sm text-gray-500">
        P: ${meal.protein}g
        C: ${meal.carbs}g
        F: ${meal.fat}g
      </p>

    </div>
  `;

  loggedItemsList.appendChild(mealElement);
}

// ============================================================
// Update Food Log Summary
// ============================================================

export function updateFoodLogSummary(
  foodLog,
  foodlogTodaySection,
  clearFoodLogBtn,
) {
  if (!foodLog || !foodlogTodaySection) return;

  const goals = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65,
  };

  const totals = {
    calories: foodLog.reduce((total, meal) => total + meal.calories, 0),
    protein: foodLog.reduce((total, meal) => total + meal.protein, 0),
    carbs: foodLog.reduce((total, meal) => total + meal.carbs, 0),
    fat: foodLog.reduce((total, meal) => total + meal.fat, 0),
  };

  const progressCards = foodlogTodaySection.querySelectorAll(".grid > div");

  const nutritionTypes = ["calories", "protein", "carbs", "fat"];

  nutritionTypes.forEach((type, index) => {
    const card = progressCards[index];

    if (!card) return;

    const valueText = card.querySelector(".text-sm.text-gray-500");

    const progressBar = card.querySelector(".w-full.bg-gray-200 > div");

    if (!valueText || !progressBar) return;

    const total = totals[type];
    const goal = goals[type];
    const unit = type === "calories" ? "kcal" : "g";

    const percentage = Math.min((total / goal) * 100, 100);

    valueText.textContent = `${total} / ${goal} ${unit}`;

    progressBar.style.width = `${percentage}%`;
  });

  const loggedItemsTitle = foodlogTodaySection.querySelector("h4");

  if (loggedItemsTitle) {
    loggedItemsTitle.textContent = `Logged Items (${foodLog.length})`;
  }

  if (clearFoodLogBtn) {
    clearFoodLogBtn.style.display = foodLog.length > 0 ? "block" : "none";
  }
}


// ============================================================
// render Modal creation
// ============================================================

export function renderLogMealModal() {
  const modal = document.createElement("div");

  modal.id = "log-meal-modal";

  modal.className =
    "fixed inset-0 bg-black/50 flex items-center justify-center z-50 hidden";

  modal.innerHTML = `
    <div
      class="bg-white rounded-2xl w-full max-w-xl mx-4 shadow-2xl"
    >
      <div class="text-left p-8">

        <div class="flex items-center gap-5 mb-8">

          <img
            id="log-meal-image"
            src=""
            alt="Meal"
            class="w-20 h-20 rounded-xl object-cover"
          />

          <div>
            <h2 class="text-2xl font-bold text-gray-900">
              Log This Meal
            </h2>

            <p
              id="log-meal-name"
              class="text-lg text-gray-500 mt-1"
            ></p>
          </div>

        </div>

        <div class="mb-8">

          <h3 class="text-lg font-semibold text-gray-700 mb-4">
            Number of Servings
          </h3>

          <div class="flex items-center gap-4">

            <button
              id="decrease-serving-btn"
              type="button"
              class="w-12 h-12 rounded-xl bg-gray-100 text-gray-600 text-3xl"
            >
              -
            </button>

            <div
              id="servings-count"
              class="w-32 h-14 rounded-xl border-2 border-gray-200 flex items-center justify-center text-2xl font-bold"
            >
              1
            </div>

            <button
              id="increase-serving-btn"
              type="button"
              class="w-12 h-12 rounded-xl bg-gray-100 text-gray-600 text-3xl"
            >
              +
            </button>

          </div>

        </div>

        <div class="bg-emerald-50 rounded-2xl px-7 py-6 mb-8">

          <p class="text-lg text-gray-600 mb-4">
            Estimated nutrition per serving:
          </p>

          <div class="grid grid-cols-4 gap-3 text-center">

            <div>
              <p
                id="log-calories"
                class="text-2xl font-bold text-emerald-600"
              >
                0
              </p>

              <p class="text-sm text-gray-500 mt-1">
                Calories
              </p>
            </div>

            <div>
              <p
                id="log-protein"
                class="text-2xl font-bold text-blue-600"
              >
                0g
              </p>

              <p class="text-sm text-gray-500 mt-1">
                Protein
              </p>
            </div>

            <div>
              <p
                id="log-carbs"
                class="text-2xl font-bold text-orange-500"
              >
                0g
              </p>

              <p class="text-sm text-gray-500 mt-1">
                Carbs
              </p>
            </div>

            <div>
              <p
                id="log-fat"
                class="text-2xl font-bold text-purple-600"
              >
                0g
              </p>

              <p class="text-sm text-gray-500 mt-1">
                Fat
              </p>
            </div>

          </div>

        </div>

        <div class="flex gap-4">

          <button
            id="cancel-log-meal-btn"
            type="button"
            class="flex-1 h-14 rounded-xl bg-gray-100 text-gray-700 text-lg font-semibold"
          >
            Cancel
          </button>

          <button
            id="confirm-log-meal-btn"
            type="button"
            class="flex-1 h-14 rounded-xl bg-blue-600 text-white text-lg font-semibold flex items-center justify-center gap-3"
          >
            <i class="fa-solid fa-clipboard-list"></i>
            Log Meal
          </button>

        </div>

      </div>
    </div>
  `;

  document.body.appendChild(modal);

  return modal;
}

// ============================================================
// open and close Modal
// ============================================================

export function openLogMealModal(
  modal,
  meal,
  nutrition,
  onConfirm,
) {
  if (!modal || !meal || !nutrition) return;

  const image = modal.querySelector("#log-meal-image");
  const name = modal.querySelector("#log-meal-name");

  const servingsElement =
    modal.querySelector("#servings-count");

  const caloriesElement =
    modal.querySelector("#log-calories");

  const proteinElement =
    modal.querySelector("#log-protein");

  const carbsElement =
    modal.querySelector("#log-carbs");

  const fatElement =
    modal.querySelector("#log-fat");

  const decreaseBtn =
    modal.querySelector("#decrease-serving-btn");

  const increaseBtn =
    modal.querySelector("#increase-serving-btn");

  const cancelBtn =
    modal.querySelector("#cancel-log-meal-btn");

  const confirmBtn =
    modal.querySelector("#confirm-log-meal-btn");

  image.src = meal.thumbnail || "";
  image.alt = meal.name || "Meal";

  name.textContent = meal.name || "Unknown Meal";

  let servings = 1;

  function updateNutrition() {
    servingsElement.textContent = servings;

    caloriesElement.textContent =
      Math.round(nutrition.calories * servings);

    proteinElement.textContent =
      `${Math.round(nutrition.protein * servings)}g`;

    carbsElement.textContent =
      `${Math.round(nutrition.carbs * servings)}g`;

    fatElement.textContent =
      `${Math.round(nutrition.fat * servings)}g`;
  }

  increaseBtn.onclick = () => {
    if (servings >= 10) return;

    servings += 0.5;

    updateNutrition();
  };

  decreaseBtn.onclick = () => {
    if (servings <= 0.5) return;

    servings -= 0.5;

    updateNutrition();
  };

  cancelBtn.onclick = () => {
    modal.classList.add("hidden");
  };

  confirmBtn.onclick = () => {
    const loggedMeal = {
      id: meal.id,
      name: meal.name,
      thumbnail: meal.thumbnail,
      servings,
      calories: Math.round(
        nutrition.calories * servings,
      ),
      protein: Math.round(
        nutrition.protein * servings,
      ),
      carbs: Math.round(
        nutrition.carbs * servings,
      ),
      fat: Math.round(
        nutrition.fat * servings,
      ),
    };

    onConfirm(loggedMeal);

    modal.classList.add("hidden");
  };

  updateNutrition();

  modal.classList.remove("hidden");
}