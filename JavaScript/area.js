import { getMealDetails } from "./main.js";

let areacards = document.getElementById("displayarea");

async function getAreas() {
    let response = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    let data = await response.json();
    return data.meals;
}

async function displayAreas() {
    let areas = await getAreas();

    let cartoona = "";

    for (let i = 0; i < areas.length; i++) {
        cartoona += `
        <div class="col-md-3">
            <div class="areacard p-4 text-center border rounded" data-area="${areas[i].strArea}">
                <i class="fa-solid fa-city fa-3x mb-3 text-white"></i>
                <h3 class="text-white">${areas[i].strArea}</h3>
            </div>
        </div>`;
    }

    areacards.innerHTML = cartoona;
}

displayAreas();

areacards.addEventListener("click", function (e) {
    let card = e.target.closest(".areacard");
    if (!card) return;

    getMealsByArea(card.dataset.area);
});

async function getMealsByArea(area) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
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

    areacards.innerHTML = cartoona;
}

areacards.addEventListener("click", function (e) {
    let card = e.target.closest(".mealcard");
    if (!card) return;

    getMealDetails(card.dataset.id);
});
