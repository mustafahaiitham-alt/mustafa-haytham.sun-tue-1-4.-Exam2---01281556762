import { getMealDetails } from "./main.js";

let ingredientCards = document.getElementById("displayingredients");

async function getIngredients() {
    let response = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    let data = await response.json();
    return data.meals;
}

async function displayIngredients() {
    let ingredients = await getIngredients();

    let cartoona = "";

    for (let i = 0; i < 20; i++) {
        cartoona += `
        <div class="col-md-3">
            <div class="ingredientcard p-4 text-center border rounded"  style="height: 200px;" data-ingredient="${ingredients[i].strIngredient}">
                <i class="fa-solid fa-bowl-food fa-3x mb-3 text-white"></i>
                <h3 class="text-white">${ingredients[i].strIngredient}</h3>
            </div>
        </div>`;
    }

    ingredientCards.innerHTML = cartoona;
}

displayIngredients();

ingredientCards.addEventListener("click", function (e) {
    let card = e.target.closest(".ingredientcard");
    if (!card) return;

    getMealsByIngredient(card.dataset.ingredient);
});

async function getMealsByIngredient(ingredient) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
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

    ingredientCards.innerHTML = cartoona;
}

ingredientCards.addEventListener("click", function (e) {
    let card = e.target.closest(".mealcard");
    if (!card) return;

    getMealDetails(card.dataset.id);
});
