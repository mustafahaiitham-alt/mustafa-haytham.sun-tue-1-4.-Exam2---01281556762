import { getMealDetails } from "./main.js";

let categorycards = document.getElementById("displaycategories");

async function Categories() {
    let response = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    let data = await response.json();
    return data.categories;
}

async function displayCategories() {
    let categories = await Categories();

    let cartoona = "";

    for (let i = 0; i < categories.length; i++) {
        cartoona += `
        <div class="col-md-3">
            <div class="categorycard" data-category="${categories[i].strCategory}">
                <img src="${categories[i].strCategoryThumb}" alt="category">
                <div class="overlayer flex-column">
                    <h3 class="text-black">${categories[i].strCategory}</h3>
                    <span class="text-center">
                        ${categories[i].strCategoryDescription.slice(0, 80)}...
                    </span>
                </div>
            </div>
        </div>`;
    }

    categorycards.innerHTML = cartoona;
}

displayCategories();

categorycards.addEventListener("click", function (e) {

    let categoryCard = e.target.closest(".categorycard");
    let mealCard = e.target.closest(".mealcard");

    if (categoryCard) {
        getMealsByCategory(categoryCard.dataset.category);
        return;
    }

    if (mealCard) {
        getMealDetails(mealCard.dataset.id);
    }

});

async function getMealsByCategory(category) {
    let response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    let data = await response.json();
    displayMeals(data.meals);
}

function displayMeals(meals) {
    let cartoona = "";

    for (let i = 0; i < meals.length; i++) {
        cartoona += `
        <div class="col-md-3">
            <div class="mealcard" data-id="${meals[i].idMeal}">
                <img src="${meals[i].strMealThumb}" alt="meal">
                <div class="overlayer">
                    <h3 class="text-black">${meals[i].strMeal}</h3>
                </div>
            </div>
        </div>`;
    }

    categorycards.innerHTML = cartoona;
}
categorycards.addEventListener("click", function (e) {
    let card = e.target.closest(".mealcard");
    if (!card) return;

    if (card.dataset.id) {
        getMealDetails(card.dataset.id); 
    }
});

