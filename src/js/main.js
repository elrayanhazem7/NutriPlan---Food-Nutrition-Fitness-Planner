// ------------------- VARIABLES ----------------------------------------------------
const loadingOverlay = document.getElementById("app-loading-overlay");
const navLinks = document.querySelectorAll(".nav-link");
const searchInput = document.getElementById("search-input");
const recipesGrid = document.getElementById("recipes-grid");
const categoriesGrid = document.getElementById("categories-grid");
const areasContainer = document.getElementById("areas-container");
const productGrid = document.getElementById("products-grid");
const mealsSection = document.getElementById("meals-section");
const searchFiltersSection = document.getElementById("search-filters-section");
const mealCategoriesSection = document.getElementById("meal-categories-section");
const allRecipesSection = document.getElementById("all-recipes-section");
const productsSection = document.getElementById("products-section");
const foodLogSection = document.getElementById("foodlog-section");
const mealDetails = document.getElementById("meal-details");
const gridViewBtn = document.getElementById("grid-view-btn");
const listViewBtn = document.getElementById("list-view-btn");
const searchBtn = document.getElementById("search-product-btn");
const searchProductInput = document.getElementById("product-search-input");
const barcodeInput = document.getElementById("barcode-input");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
const modal = document.getElementById("productModal");
const closeBtn = document.getElementById("closeModal");

let mealsList = [];
let area = [];
let selectedProduct = null;
let currentMeal = null;
let categories = [];
let foodLog = [];
let productsList = [];

// --------------------------------------------------- FUNCTIONS------------------------------------------------

// ---------------------------------Loading Function--------------------------
function hideLoading() {
    setTimeout(() => {
        loadingOverlay.style.opacity = "0";

        setTimeout(() => {
            loadingOverlay.style.display = "none";
        }, 500);
    }, 1500);

}
// --------------------------------search input function -----------------------------------------

searchInput.addEventListener("input", async function () {

    const value = this.value.trim();

    if (value === "") {
        getMeals();
        return;
    }

    const response = await fetch(
        `https://nutriplan-api.vercel.app/api/meals/search?q=${value}`
    );

    const data = await response.json();

    mealsList = data.results;

    displayMeals();
});

// -----------------show and hide sections------------------------------------

function showSection(section) {

    mealsSection.classList.add("hidden");
    productsSection.classList.add("hidden");
    foodLogSection.classList.add("hidden");
    mealDetails.classList.add("hidden");

    section.classList.remove("hidden");

}

// ------------------------------SideBar Functions-----------------------------

function setupNavigation() {

    for (let i = 0; i < navLinks.length; i++) {

        navLinks[i].addEventListener("click", function (e) {

            e.preventDefault();

            let currentLink = e.currentTarget.textContent.trim();

            // ---------------------------Hide Sections-------------------------------

            mealCategoriesSection.classList.add("hidden");
            searchFiltersSection.classList.add("hidden");
            allRecipesSection.classList.add("hidden");
            productsSection.classList.add("hidden");
            foodLogSection.classList.add("hidden");
            mealDetails.classList.add("hidden");

            // -------------------Show Sections-----------------------------------

            if (currentLink === "Meals & Recipes") {
                mealCategoriesSection.classList.remove("hidden");
                searchFiltersSection.classList.remove("hidden");
                allRecipesSection.classList.remove("hidden");
            }

            else if (currentLink === "Product Scanner") {

                productsSection.classList.remove("hidden");

                getProducts();   // هيجيب المنتجات الافتراضية

            }
            else if (currentLink === "Food Log") {

                foodLogSection.classList.remove("hidden");

            }

        });

    }

}
// ----------------------area functions--------------------------------

function getArea() {

    area = [];

    for (let i = 0; i < mealsList.length; i++) {

        if (!area.includes(mealsList[i].area)) {

            area.push(mealsList[i].area);

        }

    }

    displayArea();

}

function displayArea() {

    let cartona = `
        <div class="flex items-center gap-3 overflow-x-auto pb-2">

            <button
                class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
                data-area="all"
            >
                All Recipes
            </button>
    `;

    for (let i = 0; i < area.length; i++) {

        cartona += `
            <button
                class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
                data-area="${area[i]}"
            >
                ${area[i]}
            </button>
        `;
    }

    cartona += `</div>`;

    areasContainer.innerHTML = cartona;
}
// ----------------------category functions--------------------------------

function getCategories() {

    for (let i = 0; i < mealsList.length; i++) {

        if (!categories.includes(mealsList[i].category)) {

            categories.push(mealsList[i].category);

        }

    }
    displayCategories();

}

function displayCategories() {

    let cartona = "";

    for (let i = 0; i < categories.length; i++) {

        cartona += `
        <div
            class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
            data-category="${categories[i]}"
        >
            <div class="flex items-center gap-2.5">

                <div
                    class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                    <i class="fa-solid fa-drumstick-bite"></i>
                </div>

                <div>
                    <h3 class="text-sm font-bold text-gray-900">
                        ${categories[i]}
                    </h3>
                </div>

            </div>
        </div>
        `;
    }

    categoriesGrid.innerHTML = cartona;
}

// ----------------------meals functions--------------------------------

async function getMeals() {

    let response = await fetch("https://nutriplan-api.vercel.app/api/meals/search?");

    let data = await response.json();

    mealsList = data.results;

    getCategories();
    getArea();
    displayMeals();
}

function displayMeals() {

    let cartona = "";

    for (let i = 0; i < mealsList.length; i++) {

        cartona += `
        
        <div
            class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            data-meal-id="${mealsList[i].id}"
        >
            <div class="relative h-48 overflow-hidden">
                <img
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src="${mealsList[i].thumbnail}"
                    alt="${mealsList[i].name}"
                    loading="lazy"
                />

                <div class="absolute bottom-3 left-3 flex gap-2">

                    <span
                        class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                    >
                        ${mealsList[i].category}
                    </span>

                    <span
                        class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                    >
                        ${mealsList[i].area}
                    </span>

                </div>
            </div>

            <div class="p-4">

                <h3
                    class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                    ${mealsList[i].name}
                </h3>

                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                    Delicious recipe to try!
                </p>

                <div class="flex items-center justify-between text-xs">

                    <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${mealsList[i].category}
                    </span>

                    <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${mealsList[i].area}
                    </span>

                </div>

            </div>
        </div>
        `;
    }
    recipesGrid.innerHTML = cartona;

}

recipesGrid.addEventListener("click", function (e) {

    let card = e.target.closest(".recipe-card");

    if (!card) return;

    let mealId = card.dataset.mealId;

    showMealDetails(mealId);
});
async function showMealDetails(mealId) {

    let response = await fetch(
        `https://nutriplan-api.vercel.app/api/meals/${mealId}`
    );

    let data = await response.json();

    let meal = data.result;

    // اخفاء الأقسام
    document.getElementById("search-filters-section").style.display = "none";
    document.getElementById("meal-categories-section").style.display = "none";
    document.getElementById("all-recipes-section").style.display = "none";

    // اظهار صفحة التفاصيل
    mealDetails.style.display = "block";

    // عرض البيانات
    displayMealDetails(meal);

}

function displayMealDetails(meal) {

    let cartona = `
<div class="max-w-7xl mx-auto">

    <!-- Back Button -->
    <button
        id="back-to-meals-btn"
        class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">

        <i class="fa-solid fa-arrow-left"></i>
        <span>Back to Recipes</span>

    </button>

    <!-- Hero -->
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">

        <div class="relative h-80">

            <img
                src="${meal.thumbnail}"
                alt="${meal.name}"
                class="w-full h-full object-cover"
            >

            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

            <div class="absolute bottom-0 left-0 right-0 p-8">

                <div class="flex gap-3 mb-3">

                    <span class="px-3 py-1 bg-emerald-500 text-white rounded-full">
                        ${meal.category}
                    </span>

                    <span class="px-3 py-1 bg-blue-500 text-white rounded-full">
                        ${meal.area ?? ""}
                    </span>

                </div>

                <h1 class="text-4xl font-bold text-white">
                    ${meal.name}
                </h1>

            </div>

        </div>

    </div>

    <!-- Log Button -->
    <button
        id="log-meal-btn"
        class="mb-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">

        <i class="fa-solid fa-clipboard-list me-2"></i>
        Log This Meal

    </button>

    <!-- Ingredients -->
    <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">

        <h2 class="text-2xl font-bold mb-4">
            Ingredients
        </h2>

        ${meal.ingredients.map(item => `
            <div class="border-b py-2">
                ${item.measure} ${item.name}
            </div>
        `).join("")}

    </div>

    <!-- Instructions -->
    <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">

        <h2 class="text-2xl font-bold mb-4">
            Instructions
        </h2>

        ${meal.instructions.map((step, index) => `

            <div class="flex gap-4 mb-4">

                <div
                    class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center">

                    ${index + 1}

                </div>

                <p>${step}</p>

            </div>

        `).join("")}

    </div>

    ${meal.youtube
            ?
            `
        <div class="bg-white rounded-2xl shadow-lg p-6">

            <h2 class="text-2xl font-bold mb-4">
                Video Tutorial
            </h2>

            <iframe
                class="w-full aspect-video rounded-xl"
                src="${meal.youtube.replace("watch?v=", "embed/")}"
                allowfullscreen>
            </iframe>

        </div>
        `
            :
            ""
        }

</div>
`;

    mealDetails.innerHTML = cartona;

    //==================== Back Button ====================

    document.getElementById("back-to-meals-btn").addEventListener("click", function () {

        mealDetails.style.display = "none";

        document.getElementById("search-filters-section").style.display = "block";
        document.getElementById("meal-categories-section").style.display = "block";
        document.getElementById("all-recipes-section").style.display = "block";

    });

    //==================== Log Button ====================

    document.getElementById("log-meal-btn").addEventListener("click", function () {
        logMeal(meal);
    });
}
// ------------------------- GRID AND LIST BUTTON functions--------------------------------------------

gridViewBtn.addEventListener("click", function () {

    recipesGrid.classList.remove("grid-cols-1", "md:grid-cols-2");

    recipesGrid.classList.add(
        "grid-cols-1",
        "md:grid-cols-2",
        "lg:grid-cols-4",
    );

    gridViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
    listViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");

});

listViewBtn.addEventListener("click", function () {

    recipesGrid.classList.remove(
        "grid-cols-1",
        "md:grid-cols-2",
        "lg:grid-cols-3",
        "xl:grid-cols-4"
    );

    recipesGrid.classList.add(
        "grid-cols-1",
        "md:grid-cols-2"
    );

    listViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
    gridViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");

});

// ----------------local storge ya to7aa----------------------------------------

function logMeal(meal) {

    const loggedMeals = getLoggedMeals();

    if (loggedMeals.some(item => item.id === meal.id)) {

        Swal.fire({
            icon: "warning",
            title: "Already Added",
            text: "This meal is already in your food log."
        });

        return;
    }

    let servings = 1;

    const nutrition = {
        calories: Math.floor(Math.random() * 300 + 300),
        protein: Math.floor(Math.random() * 20 + 20),
        carbs: Math.floor(Math.random() * 30 + 30),
        fat: Math.floor(Math.random() * 15 + 10)
    };

    const popup = document.createElement("div");

    popup.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;

    popup.innerHTML = `
        <div style="background:white;border-radius:20px;padding:30px;width:420px;max-width:90%;">

            <div style="display:flex;gap:15px;align-items:center;margin-bottom:25px;">

                <img
                    src="${meal.thumbnail}"
                    style="width:70px;height:70px;border-radius:12px;object-fit:cover;"
                >

                <div>
                    <h2 style="font-size:22px;font-weight:bold;margin:0;">
                        Log This Meal
                    </h2>

                    <p style="margin-top:5px;color:#666;">
                        ${meal.name}
                    </p>
                </div>

            </div>

            <h3 style="margin-bottom:12px;">
                Number of Servings
            </h3>

            <div style="display:flex;align-items:center;gap:15px;margin-bottom:25px;">

                <button
                    id="minus-btn"
                    style="width:40px;height:40px;border:none;border-radius:8px;background:#eee;font-size:22px;cursor:pointer;">
                    -
                </button>

                <span
                    id="servings-num"
                    style="font-size:22px;font-weight:bold;width:30px;text-align:center;">
                    1
                </span>

                <button
                    id="plus-btn"
                    style="width:40px;height:40px;border:none;border-radius:8px;background:#eee;font-size:22px;cursor:pointer;">
                    +
                </button>

            </div>

            <div style="background:#f0fdf4;padding:18px;border-radius:12px;margin-bottom:25px;">

                <p style="font-weight:bold;text-align:center;margin-bottom:15px;">
                    Estimated Nutrition
                </p>

                <div style="display:flex;justify-content:space-between;text-align:center;">

                    <div>
                        <h3 id="cal-val">${nutrition.calories}</h3>
                        <small>Calories</small>
                    </div>

                    <div>
                        <h3 id="pro-val">${nutrition.protein}g</h3>
                        <small>Protein</small>
                    </div>

                    <div>
                        <h3 id="carb-val">${nutrition.carbs}g</h3>
                        <small>Carbs</small>
                    </div>

                    <div>
                        <h3 id="fat-val">${nutrition.fat}g</h3>
                        <small>Fat</small>
                    </div>

                </div>

            </div>

            <div style="display:flex;gap:10px;">

                <button
                    id="cancel-btn"
                    style="flex:1;padding:12px;border:none;border-radius:10px;background:#ddd;cursor:pointer;">
                    Cancel
                </button>

                <button
                    id="confirm-btn"
                    style="flex:1;padding:12px;border:none;border-radius:10px;background:#2563eb;color:white;cursor:pointer;">
                    Log Meal
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(popup);

    const servingsNum = popup.querySelector("#servings-num");
    const calVal = popup.querySelector("#cal-val");
    const proVal = popup.querySelector("#pro-val");
    const carbVal = popup.querySelector("#carb-val");
    const fatVal = popup.querySelector("#fat-val");

    function updateNutrition() {

        servingsNum.textContent = servings;
        calVal.textContent = nutrition.calories * servings;
        proVal.textContent = `${nutrition.protein * servings}g`;
        carbVal.textContent = `${nutrition.carbs * servings}g`;
        fatVal.textContent = `${nutrition.fat * servings}g`;

    }

    popup.querySelector("#plus-btn").onclick = () => {

        servings++;
        updateNutrition();

    };

    popup.querySelector("#minus-btn").onclick = () => {

        if (servings > 1) {

            servings--;
            updateNutrition();

        }

    };

    popup.querySelector("#cancel-btn").onclick = () => {

        popup.remove();

    };

    popup.querySelector("#confirm-btn").onclick = () => {

        popup.remove();
        loggedMeals.push({

            id: meal.id,
            name: meal.name,
            thumbnail: meal.thumbnail,
            category: meal.category,
            area: meal.area,
            servings,

            calories: nutrition.calories * servings,
            protein: nutrition.protein * servings,
            carbs: nutrition.carbs * servings,
            fat: nutrition.fat * servings

        });
        smartRefresh();
        localStorage.setItem("loggedMeals", JSON.stringify(loggedMeals));

        popup.remove();

        mealDetails.classList.add("hidden");
        searchFiltersSection.classList.add("hidden");
        mealCategoriesSection.classList.add("hidden");
        allRecipesSection.classList.add("hidden");
        productsSection.classList.add("hidden");

        foodLogSection.classList.remove("hidden");

        // تحديث الـ Active Link
        navLinks.forEach(link => {

            link.classList.remove(
                "bg-emerald-50",
                "text-emerald-700"
            );

            link.classList.add("text-gray-600");

        });

        navLinks.forEach(link => {

            if (link.textContent.trim() === "Food Log") {

                link.classList.add(
                    "bg-emerald-50",
                    "text-emerald-700"
                );

                link.classList.remove("text-gray-600");

            }

        });

        displayLoggedMeals();

        Swal.fire({

            icon: "success",
            title: "Meal Logged Successfully!",
            text: `${meal.name} has been added to your Food Log.`,
            timer: 1700,
            showConfirmButton: false

        });

    };

}

function getLoggedMeals() {
    return JSON.parse(localStorage.getItem("loggedMeals")) || [];
}
function displayLoggedMeals() {

    let meals = getLoggedMeals();

    let loggedItemsList = document.getElementById("logged-items-list");

    let count = document.querySelector("#foodlog-section h4");

    let clearBtn = document.getElementById("clear-foodlog");

    count.innerHTML = `Logged Items (${meals.length})`;

    if (meals.length === 0) {

        loggedItemsList.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
                <p class="font-medium">No meals logged today</p>
                <p class="text-sm">
                    Add meals from the Meals page or scan products
                </p>
            </div>
        `;

        clearBtn.style.display = "none";
        return;
    }

    clearBtn.style.display = "block";

    let cartona = "";

    meals.forEach(meal => {

        cartona += `
<div class="flex items-center justify-between bg-gray-200 rounded-xl p-4 shadow-sm">

  <!-- LEFT -->
  <div class="flex items-center gap-3">

    <img
      src="${meal.thumbnail}"
      class="w-14 h-14 rounded-lg object-cover"
    >

    <div>

      <h3 class="font-semibold text-gray-900">
        ${meal.name}
      </h3>

      <p class="text-sm text-gray-600">

        ${meal.type === "product"

                ? `${meal.brand || "Unknown Brand"} • <span class="text-blue-500">Product</span>`

                : `${meal.servings} serving • <span class="text-gray-500">Recipe</span>`
            }

      </p>

    </div>

  </div>

  <!-- RIGHT -->
  <div class="flex items-center gap-4">

    <div class="text-right">

      <div class="text-emerald-600 font-bold">
        ${meal.calories} kcal
      </div>

      <div class="flex gap-2 text-xs mt-1 justify-end">

        <span class="bg-white px-2 py-1 rounded">
          ${meal.protein}g P
        </span>

        <span class="bg-white px-2 py-1 rounded">
          ${meal.carbs}g C
        </span>

        <span class="bg-white px-2 py-1 rounded">
          ${meal.fat}g F
        </span>

      </div>

    </div>

    <button
      onclick="deleteMeal('${meal.id}')"
      class="text-red-500 hover:text-red-700 transition"
      title="Delete"
    >
      <i class="fa-solid fa-trash"></i>
    </button>

  </div>

</div>
`;

    });

    loggedItemsList.innerHTML = cartona;

}

function updateNutritionProgress() {

    const meals = getLoggedMeals();

    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;

    meals.forEach(meal => {
        calories += meal.calories;
        protein += meal.protein;
        carbs += meal.carbs;
        fat += meal.fat;
    });

    const goals = {
        calories: 2000,
        protein: 50,
        carbs: 250,
        fat: 65
    };

    // النصوص
    document.getElementById("calories-text").textContent =
        `${calories} / ${goals.calories} kcal`;

    document.getElementById("protein-text").textContent =
        `${protein} / ${goals.protein} g`;

    document.getElementById("carbs-text").textContent =
        `${carbs} / ${goals.carbs} g`;

    document.getElementById("fat-text").textContent =
        `${fat} / ${goals.fat} g`;

    // الـ bars
    document.getElementById("calories-bar").style.width =
        Math.min((calories / goals.calories) * 100, 100) + "%";

    document.getElementById("protein-bar").style.width =
        Math.min((protein / goals.protein) * 100, 100) + "%";

    document.getElementById("carbs-bar").style.width =
        Math.min((carbs / goals.carbs) * 100, 100) + "%";

    document.getElementById("fat-bar").style.width =
        Math.min((fat / goals.fat) * 100, 100) + "%";
}

function getWeeklyData() {

    const meals = JSON.parse(localStorage.getItem("loggedMeals")) || [];

    let totalCalories = 0;

    meals.forEach(meal => {
        totalCalories += meal.calories;
    });

    return {
        calories: totalCalories
    };
}

function renderWeeklyOverview() {

    const container = document.getElementById("weekly-chart");

    const today = new Date();
    const meals = getLoggedMeals();

    const days = [];

    for (let i = 0; i < 7; i++) {

        let d = new Date();
        d.setDate(today.getDate() - (6 - i));

        days.push({
            date: d,
            label: d.toLocaleDateString("en-US", { weekday: "short" }),
            day: d.getDate(),
            calories: 0,
            items: 0
        });
    }

    const lastIndex = 6;

    meals.forEach(meal => {
        days[lastIndex].calories += meal.calories;
        days[lastIndex].items++;
    });

    let cartona = "";

    days.forEach((d, i) => {

        const isActive = i === lastIndex && d.calories > 0;

        cartona += `
            <div class="w-full rounded-xl p-4 transition-all ${isActive ? "bg-indigo-100" : "bg-white"
            } shadow-sm">

                <p class="text-sm text-gray-500">
                    ${d.label}
                </p>

                <p class="text-xl font-semibold">
                    ${d.day}
                </p>

                <div class="mt-3">

                    <p class="text-lg font-bold ${d.calories > 0
                ? "text-emerald-600"
                : "text-gray-300"
            }">
                        ${d.calories}
                    </p>

                    <p class="text-xs text-gray-400">
                        kcal
                    </p>

                    <p class="text-xs text-gray-500 mt-1">
                        ${d.items} items
                    </p>

                </div>

            </div>
        `;
    });

    container.innerHTML = cartona;
}

function updateTodayDate() {
    const today = new Date();

    const options = {
        weekday: "long",
        month: "short",
        day: "numeric"
    };

    document.getElementById("foodlog-date").textContent =
        today.toLocaleDateString("en-US", options);
}

// -------------------------------- search by area and category-------------------------------

categoriesGrid.addEventListener("click", function (e) {

    let card = e.target.closest(".category-card");

    if (card) {

        let category = card.dataset.category;
        getMealsByCategory(category)

    }

});
async function getMealsByCategory(category) {

    let response = await fetch(
        `https://nutriplan-api.vercel.app/api/meals/filter?category=${category}&page=1&limit=25`
    );

    let data = await response.json();

    mealsList = data.results;

    displayMeals();
}
areasContainer.addEventListener("click", function (e) {
    let button = e.target.closest("button");
    if (button) {
        let area = button.dataset.area;
        getMealsByArea(area)
    }
})
async function getMealsByArea(area) {
    let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`);
    let data = await response.json();
    mealsList = data.results;
    displayMeals();
}

function deleteMeal(id = null) {

    const isClearAll = (id === null);

    Swal.fire({
        title: isClearAll ? "Clear All Meals?" : "Delete this meal?",
        text: isClearAll
            ? "This will remove all logged meals."
            : "This meal will be removed from your food log.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: isClearAll ? "Yes, clear all!" : "Yes, delete it!",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#ef4444",
        cancelButtonColor: "#6b7280"
    }).then((result) => {

        if (!result.isConfirmed) return;

        let loggedMeals = JSON.parse(localStorage.getItem("loggedMeals")) || [];

        if (isClearAll) {
            loggedMeals = [];
        } else {
            loggedMeals = loggedMeals.filter(meal => Number(meal.id) !== Number(id));
        }

        localStorage.setItem("loggedMeals", JSON.stringify(loggedMeals));

        displayLoggedMeals();
        updateNutritionProgress();
        renderWeeklyOverview();
    });
}

document.getElementById("clear-foodlog")
    .addEventListener("click", () => deleteMeal());

function refreshUI() {
    displayLoggedMeals();
    updateNutritionProgress();
    renderWeeklyOverview();
}

function smartRefresh() {

    const loader = document.getElementById("app-loading-overlay");

    loader.classList.remove("hidden");

    setTimeout(() => {

        refreshUI();

        loader.classList.add("hidden");

    }, 200);
}
//-----------------------product card----------------------------

closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {
        modal.classList.add("hidden");
    }

});

document.getElementById("closeModalButton").addEventListener("click", () => {
    modal.classList.add("hidden");
});


// -----------------products  function------------------------------

function displayProducts(products = productsList) {

    let cartona = "";

    products.forEach(product => {

        cartona += `
        <div
            class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            data-barcode="${product.barcode}"
        >

            <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">

                <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image || 'https://placehold.co/400x400?text=No+Image'}"
                    alt="${product.name}"
                    loading="lazy"
                />

                <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    Nutri-Score ${product.nutritionGrade?.toUpperCase() || "N/A"}
                </div>

                <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                >
                    ${product.novaGroup ?? "-"}
                </div>

            </div>

            <div class="p-4">

                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                    ${product.brand || "Unknown Brand"}
                </p>

                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${product.name}
                </h3>

                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">

                    <span>
                        <i class="fa-solid fa-fire mr-1"></i>
                        ${product.nutrients?.calories ?? 0} kcal
                    </span>

                </div>

                <div class="grid grid-cols-4 gap-1 text-center">

                    <div class="bg-emerald-50 rounded p-1.5">
                        <p class="text-xs font-bold text-emerald-700">
                            ${product.nutrients?.protein ?? 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">
                            Protein
                        </p>
                    </div>

                    <div class="bg-blue-50 rounded p-1.5">
                        <p class="text-xs font-bold text-blue-700">
                            ${product.nutrients?.carbs ?? 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">
                            Carbs
                        </p>
                    </div>

                    <div class="bg-purple-50 rounded p-1.5">
                        <p class="text-xs font-bold text-purple-700">
                            ${product.nutrients?.fat ?? 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">
                            Fat
                        </p>
                    </div>

                    <div class="bg-orange-50 rounded p-1.5">
                        <p class="text-xs font-bold text-orange-700">
                            ${product.nutrients?.sugar ?? 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">
                            Sugar
                        </p>
                    </div>

                </div>

            </div>

        </div>
        `;

    });

    productGrid.innerHTML = cartona;

    document.querySelectorAll(".product-card").forEach(card => {

        card.onclick = () => {

            const barcode = card.dataset.barcode;
            const product = products.find(p => p.barcode == barcode);
            selectedProduct = product;

            document.getElementById("modalImage").src = product.image;
            document.getElementById("modalBrand").textContent = product.brand;
            document.getElementById("modalName").textContent = product.name;
            document.getElementById("modalQuantity").textContent = product.quantity;

            document.getElementById("modalGrade").textContent =
                product.nutritionGrade.toUpperCase();

            document.getElementById("modalNova").textContent =
                product.novaGroup;

            document.getElementById("modalCalories").textContent =
                product.nutrients.calories;

            document.getElementById("modalProtein").textContent =
                product.nutrients.protein + "g";

            document.getElementById("modalCarbs").textContent =
                product.nutrients.carbs + "g";

            document.getElementById("modalFat").textContent =
                product.nutrients.fat + "g";

            document.getElementById("modalSugar").textContent =
                product.nutrients.sugar + "g";

            document.getElementById("productModal").classList.remove("hidden");

        };

    });
    document.getElementById("products-count").textContent =
        `${products.length} Products Found`;

}
//--------------------------------product search by name--------------------------
async function getProducts(searchValue = "") {

    let url;

    if (searchValue.trim() === "") {
        url = "https://nutriplan-api.vercel.app/api/products/search?q=milk&page=1&limit=24";

    } else {

        url = `https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(searchValue)}&page=1&limit=24`;

    }

    const response = await fetch(url);
    const data = await response.json();

    productsList = data.results || [];

    displayProducts(productsList);
}
searchBtn.addEventListener("click", function () {

    getProducts(searchProductInput.value);

});

searchProductInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        getProducts(this.value);
    }

});

//--------------------------------product search by barcode--------------------------

async function searchByBarcode(barcode) {

    barcode = barcode.trim();

    if (!barcode) return;

    const response = await fetch(
        `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`
    );

    console.log(response.status);
    console.log(response.url);

    const data = await response.json();
    productsList = [data.result];
    displayProducts(productsList);
}

lookupBarcodeBtn.addEventListener("click", function () {

    searchByBarcode(barcodeInput.value);

});

barcodeInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        searchByBarcode(this.value);

    }
});
//------------------------------------------------------------------------------
hideLoading();
setupNavigation()
getMeals();
displayLoggedMeals();
displayLoggedMeals();
updateNutritionProgress();
renderWeeklyOverview();
updateTodayDate();
//----------------------------------------------------
