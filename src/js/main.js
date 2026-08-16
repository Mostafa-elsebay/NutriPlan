//imports elements
// ============================================================
//import Product
// ============================================================
import {
  searchProducts as searchProductsAPI,
  getProductByBarcode,
  getProductCategories,
  getProductsByCategory,
} from "./api/productdb.js";

import {
  displayProducts,
  displayBarcodeProduct,
  displayProductCategories,
} from "./ui/components.js";

import { appState } from "./state/appState.js";

// ============================================================
//import meals
// ============================================================
import {
  searchMeals,
  filterMeals,
  getRandomMeals,
  getMealCategories,
  getMealAreas,
  getMealById,
  analyzeRecipeNutrition,
} from "./api/mealdb.js";

import {
  displayMealCategories,
  displayMeals,
  displayMealAreas,
  displayRandomMeals,
  displayMealDetails,
  displayNutritionFacts,
  showNutritionLoading,
  displayLoggedMeal,
  updateFoodLogSummary,
  renderLogMealModal,
  openLogMealModal,
} from "./ui/components.js";

// ============================================================
// default hash
// ============================================================
(() => {
  location.hash = "home";
})();

// ============================================================
// DOM Elements
// ============================================================

const APIKey = "0G2jwTRZMEgkMM57GnTiYrisBuznr6aBrcLmwtZY";

// ============================================================
// loading to get all data from API
// ============================================================
const loadingOverlay = document.getElementById("app-loading-overlay");

// ============================================================
// Modal Elements
// ============================================================
const logMealModal = renderLogMealModal();
// ============================================================
// Product elements
// ============================================================
const productSearchInput = document.getElementById("product-search-input");
const searchProductBtn = document.getElementById("search-product-btn");
const barcodeInput = document.getElementById("barcode-input");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
const productsGrid = document.getElementById("products-grid");
const productsCount = document.getElementById("products-count");
const nutriScoreButtons = document.querySelectorAll(".nutri-score-filter");
const productCategories = document.getElementById("product-categories");

// ============================================================
// Meal elements
// ============================================================
const categoriesGrid = document.getElementById("categories-grid");
const recipesGrid = document.getElementById("recipes-grid");
const searchInput = document.getElementById("search-input");
const recipesCount = document.getElementById("recipes-count");
const areasContainer = document.getElementById("areas-container");
const mealDetails = document.getElementById("meal-details");
const backToMealsBtn = document.getElementById("back-to-meals-btn");
const logMealBtn = document.getElementById("log-meal-btn");

const nutritionFactsContainer = document.getElementById(
  "nutrition-facts-container",
);

// ============================================================
// Food Log elements
// ============================================================
const loggedItemsList = document.getElementById("logged-items-list");
const clearFoodLogBtn = document.getElementById("clear-foodlog");
const foodlogTodaySection = document.getElementById("foodlog-today-section");
const savedFoodLog = localStorage.getItem("foodLog");

// Navigation Buttons (Sections in HTML)
const navLinks = document.querySelectorAll(".nav-link");

const mealsNav = navLinks[0];
const productNav = navLinks[1];
const foodlogNav = navLinks[2];

// Sections in HTML
const mealsSection = document.getElementById("meals-section");
const productSection = document.getElementById("products-section");

// Meals sections
const headerTitle = document.querySelector("#header h1");
const headerDescription = document.querySelector("#header p");
const searchFiltersSection = document.getElementById("search-filters-section");
const mealCategoriesSection = document.getElementById(
  "meal-categories-section",
);
const allRecipesSection = document.getElementById("all-recipes-section");
const mealDetailsSection = document.getElementById("meal-details");

// Product section
const productsSection = document.getElementById("products-section");

// Food Log section
const foodlogSection = document.getElementById("foodlog-section");

function showMeals() {
  searchFiltersSection.classList.remove("hidden");
  mealDetailsSection.classList.add("hidden");
  mealCategoriesSection.classList.remove("hidden");
  allRecipesSection.classList.remove("hidden");
  productsSection.classList.add("hidden");
  foodlogSection.classList.add("hidden");

  headerTitle.textContent = "Meals & Recipes";
  headerDescription.textContent =
    "Discover delicious and nutritious recipes tailored for you";
}

function showProducts() {
  searchFiltersSection.classList.add("hidden");
  mealDetailsSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  productsSection.classList.remove("hidden");
  foodlogSection.classList.add("hidden");

  headerTitle.textContent = "Product Scanner";
  headerDescription.textContent = "Search packaged foods by name or barcode";
}

function showFoodLog() {
  searchFiltersSection.classList.add("hidden");
  mealDetailsSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  productsSection.classList.add("hidden");
  foodlogSection.classList.remove("hidden");

  headerTitle.textContent = "Food Log";
  headerDescription.textContent = "Track your daily nutrition and food intake";
}

function showRecipeDetails(meal) {
  searchFiltersSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  mealDetailsSection.classList.remove("hidden");

  location.hash = `meals/${encodeURIComponent(meal.name)}`;

  displayMealDetails(meal, mealDetails);
}

function backToRecipes() {
  mealDetailsSection.classList.add("hidden");
  searchFiltersSection.classList.remove("hidden");
  mealCategoriesSection.classList.remove("hidden");
  allRecipesSection.classList.remove("hidden");

  headerTitle.textContent = "Meals & Recipes";
  headerDescription.textContent =
    "Discover delicious and nutritious recipes tailored for you";

  location.hash = "home";
}

backToMealsBtn.addEventListener("click", () => {
  backToRecipes();
});

function setActiveNav(activeNav) {
  navLinks.forEach((nav) => {
    nav.classList.remove("bg-emerald-50", "text-emerald-700");

    nav.classList.add("text-gray-600");

    const span = nav.querySelector("span");

    if (span) {
      span.classList.remove("font-semibold");
      span.classList.add("font-medium");
    }
  });

  activeNav.classList.remove("text-gray-600");

  activeNav.classList.add("bg-emerald-50", "text-emerald-700");

  const span = activeNav.querySelector("span");

  if (span) {
    span.classList.remove("font-medium");
    span.classList.add("font-semibold");
  }
}

// Meals Click on Nav
mealsNav.addEventListener("click", (e) => {
  e.preventDefault();

  showMeals();
  setActiveNav(mealsNav);

  location.hash = "home";
});

// Product Scanner Click on Nav
productNav.addEventListener("click", (e) => {
  e.preventDefault();

  showProducts();
  setActiveNav(productNav);

  location.hash = "products";
});

// Food Log Click on Nav
foodlogNav.addEventListener("click", (e) => {
  e.preventDefault();

  showFoodLog();
  setActiveNav(foodlogNav);

  location.hash = "foodlog";
});

//check localStorage
if (savedFoodLog) {
  appState.foodLog = JSON.parse(savedFoodLog);
}

appState.foodLog.forEach((meal) => {
  displayLoggedMeal(meal, loggedItemsList);
});

updateFoodLogSummary(appState.foodLog, foodlogTodaySection, clearFoodLogBtn);

// ============================================================
// Product Search
// ============================================================

async function searchProducts() {
  const product = productSearchInput.value.trim();
  const data = await searchProductsAPI(product);
  appState.searchQuery = product;
  appState.products = data.results;

  displayProducts(data.results, productsGrid, productsCount);
}

searchProductBtn.addEventListener("click", searchProducts);

displayProducts([], productsGrid, productsCount);

// ============================================================
// Barcode Lookup
// ============================================================

async function lookupBarcode() {
  const barcode = barcodeInput.value.trim();
  const data = await getProductByBarcode(barcode);
  appState.barcode = barcode;
  appState.selectedProduct = data.result;
  appState.products = [data.result];

  displayBarcodeProduct(data.result, productsGrid, productsCount);
}

lookupBarcodeBtn.addEventListener("click", lookupBarcode);

// ============================================================
// Nutri-Score Filter
// ============================================================

nutriScoreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const grade = button.dataset.grade;

    if (grade === "") {
      displayProducts(appState.products, productsGrid, productsCount);

      return;
    }
    const filteredProducts = appState.products.filter(
      (product) =>
        product.nutritionGrade?.toLowerCase() === grade.toLowerCase(),
    );

    displayProducts(filteredProducts, productsGrid, productsCount);
  });
});

// ============================================================
// Load Product Categories
// ============================================================

async function loadProductCategories() {
  const data = await getProductCategories();
  displayProductCategories(data.results, productCategories);
}

// loadProductCategories(); we will call it by Loading & initailize meal

// ============================================================
// Product Category Filter
// ============================================================

productCategories.addEventListener("click", async (e) => {
  const button = e.target.closest(".product-category-btn");

  if (!button) return;
  const category = button.dataset.category;
  const data = await getProductsByCategory(category);
  appState.category = category;
  appState.products = data.results;

  displayProducts(appState.products, productsGrid, productsCount);
});

async function loadMeals() {
  const data = await searchMeals("chicken");

  appState.meals = data.results || [];
  recipesCount.textContent = `Showing ${appState.meals.length} recipes`;
  displayMeals(appState.meals, recipesGrid);
}

// loadMeals(); we will call it by Loading & initailize meal

// ============================================================
// Meal Search
// ============================================================

searchInput.addEventListener("keydown", async (e) => {
  if (e.key !== "Enter") return;
  const query = searchInput.value.trim();

  if (!query) return;
  const data = await searchMeals(query);
  appState.meals = data.results || [];
  recipesCount.textContent = `Showing ${appState.meals.length} recipes`;

  displayMeals(appState.meals, recipesGrid);
});

// ============================================================
// Load Meal Categories
// ============================================================

async function loadMealCategories() {
  const data = await getMealCategories();
  displayMealCategories(data.results, categoriesGrid);
}

// loadMealCategories(); we will call it by Loading & initailize meal

// ============================================================
// Meal Category Filter
// ============================================================

categoriesGrid.addEventListener("click", async (e) => {
  const card = e.target.closest(".category-card");
  if (!card) return;
  const category = card.dataset.category;
  const data = await filterMeals({ category: category });
  appState.meals = data.results || [];
  recipesCount.textContent = `Showing ${appState.meals.length} recipes`;

  displayMeals(appState.meals, recipesGrid);
});

// ============================================================
// Load Meal Areas
// ============================================================

async function loadMealAreas() {
  const data = await getMealAreas();
  displayMealAreas(data.results, areasContainer);
}

// loadMealAreas(); we will call it by Loading & initailize meal

// ============================================================
// Meal Area Filter
// ============================================================

areasContainer.addEventListener("click", async (e) => {
  const button = e.target.closest(".meal-area-btn");

  if (!button) return;
  const area = button.dataset.area;
  if (area === "") {
    const data = await searchMeals("chicken");
    appState.meals = data.results || [];
    recipesCount.textContent = `Showing ${appState.meals.length} recipes`;

    displayMeals(appState.meals, recipesGrid);
    return;
  }

  const data = await filterMeals({
    area: area,
  });
  appState.meals = data.results || [];
  recipesCount.textContent = `Showing ${appState.meals.length} recipes`;
  displayMeals(appState.meals, recipesGrid);
});

// ============================================================
// Random Meals
// ============================================================

async function loadRandomMeals() {
  const data = await getRandomMeals(3);
  console.log("Random Meals:", data);
  const meals = data.results || [];
  displayRandomMeals(meals, recipesGrid);
}

// ============================================================
// Loading Overlay
// ============================================================

function hideLoadingOverlay() {
  setTimeout(() => {
    loadingOverlay.classList.add("hidden");
  }, 500);
}

// ============================================================
// App Initialization
// ============================================================

async function initializeApp() {
  try {
    await Promise.all([
      loadMeals(),
      loadMealCategories(),
      loadMealAreas(),
      loadProductCategories(),
    ]);

    hideLoadingOverlay();
  } catch (error) {
    console.error("Failed to initialize app:", error);

    hideLoadingOverlay();
  }
}

initializeApp();

// ============================================================
// Loading of proteins - carbs
// ============================================================

async function nutritionLoading() {
  logMealBtn.disabled = true;
  const loading = showNutritionLoading(nutritionFactsContainer);
  const nutritionData = await analyzeRecipeNutrition(
    appState.selectedMeal,
    APIKey,
  );

  if (nutritionData.success) {
    appState.nutrition = nutritionData.data.perServing;

    displayNutritionFacts(
      {
        ...nutritionData.data.perServing,
        totalCalories: nutritionData.data.totals.calories,
      },
      nutritionFactsContainer,
    );
    logMealBtn.disabled = false;
  }
  loading.remove();
}

// ============================================================
// Display Meal when i click on card
// ============================================================

recipesGrid.addEventListener("click", async (e) => {
  const card = e.target.closest(".recipe-card");

  if (!card) return;
  const mealId = card.dataset.mealId;
  const data = await getMealById(mealId);
  appState.selectedMeal = data.result;
  showRecipeDetails(appState.selectedMeal);
  await nutritionLoading();
});

// ============================================================
//log Meal Button add to Food log
// ============================================================
logMealBtn.addEventListener("click", () => {
  const meal = appState.selectedMeal;
  const nutrition = appState.nutrition;

  openLogMealModal(logMealModal, meal, nutrition, (loggedMeal) => {
    appState.foodLog.push(loggedMeal);
    localStorage.setItem("foodLog", JSON.stringify(appState.foodLog));
    displayLoggedMeal(loggedMeal, loggedItemsList);
    updateFoodLogSummary(
      appState.foodLog,
      foodlogTodaySection,
      clearFoodLogBtn,
    );
    Swal.fire({
  icon: "success",
  title: "Meal Logged!",
  html: `
    <p style="font-size: 18px; color: #64748b;">
      ${loggedMeal.name} (${loggedMeal.servings} serving)
      has been added to your daily log.
    </p>

    <p style="
      font-size: 22px;
      font-weight: bold;
      color: #059669;
      margin-top: 10px;
    ">
      +${loggedMeal.calories} calories
    </p>
  `,
  position: "center",
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,
});
  });
});

clearFoodLogBtn.addEventListener("click", async () => {
  const result = await Swal.fire({
    title: "Clear Today's Log?",
    text: "This will remove all logged food items for today.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, clear it!",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    reverseButtons: true,
  });

  if (!result.isConfirmed) return;
  appState.foodLog = [];
  localStorage.removeItem("foodLog");
  loggedItemsList.innerHTML = `
    <div class="text-center py-8 text-gray-500">
      <i
        class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
      ></i>

      <p class="font-medium">
        No meals logged today
      </p>

      <p class="text-sm">
        Add meals from the Meals page or scan products
      </p>
    </div>
  `;

  updateFoodLogSummary(appState.foodLog, foodlogTodaySection, clearFoodLogBtn);
});
