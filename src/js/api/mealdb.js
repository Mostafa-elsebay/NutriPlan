// ============================================================
// Meal API
// ============================================================

const API_URL = "https://nutriplan-api.vercel.app/api/meals";
// ============================================================
// Search Meals
// ============================================================
export async function searchMeals(query) {
  const response = await fetch(
    `${API_URL}/search?q=${encodeURIComponent(query)}&page=1&limit=25`,
  );
  const data = await response.json();
  return data;
}
// ============================================================
// Filter Meals 
// ============================================================
export async function filterMeals({ category, area, ingredient } = {}) {
  const params = new URLSearchParams();
  if (category) params.append("category", category);
  if (area) params.append("area", area);
  if (ingredient) params.append("ingredient", ingredient);
  params.append("page", "1");
  params.append("limit", "25");
  const response = await fetch(
    `${API_URL}/filter?${params.toString()}`
  );
  const data = await response.json();
  return data;
}
// ============================================================
// Get Random Meals
// ============================================================
export async function getRandomMeals(count = 3) {
  const response = await fetch(`${API_URL}/random?count=${count}`);
  const data = await response.json();
  return data;
}
// ============================================================
// Get All Categories
// ============================================================
export async function getMealCategories() {
  const response = await fetch(`${API_URL}/categories`);
  const data = await response.json();
  return data;
}
// ============================================================
// Get All Areas
// ============================================================
export async function getMealAreas() {
  const response = await fetch(`${API_URL}/areas`);
  const data = await response.json();
  return data;
}

// ============================================================
// Get Meal By ID When User click on Item 
// ============================================================

export async function getMealById(id) {
  const response = await fetch(
    `${API_URL}/${encodeURIComponent(id)}`
  );

  const data = await response.json();

  return data;
}


// ============================================================
// Analyze Recipe Nutrition
// ============================================================

export async function analyzeRecipeNutrition(meal, apiKey) {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        recipeName: meal.name,

        ingredients: meal.ingredients.map(
          (item) => `${item.measure} ${item.ingredient}`
        ),
      }),
    }
  );

  const data = await response.json();
  return data;
}