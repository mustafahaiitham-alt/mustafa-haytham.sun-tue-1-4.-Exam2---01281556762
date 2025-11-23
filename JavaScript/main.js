import { displaybyname, displaybyletter } from "./search.js";

let sidnav = document.getElementById("SIDNAV");
let topnav = document.getElementById("TOPNAV");
let navtoggle = document.getElementById("navToggle");
let toggle = document.getElementById("toggle");
let data = document.getElementById("displayrow");
let lightbox = document.getElementById("lightbox");

let name = document.getElementById("searchbyname");
let letter = document.getElementById("searchbyfirstletter");

if (navtoggle) {
    navtoggle.addEventListener("click", function () {
        sidnav.classList.toggle("openside");
        topnav.classList.toggle("opentop");

        if (sidnav.classList.contains("openside") || topnav.classList.contains("opentop")) {
            toggle.classList.remove("fa-toggle-off");
            toggle.classList.add("fa-toggle-on");
        } else {
            toggle.classList.add("fa-toggle-off");
            toggle.classList.remove("fa-toggle-on");
        }
    });
}

async function getData() {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=b`);
    let data = await response.json();
    console.log(data);
    return data.meals;
}
async function display() {
    let meals = await getData();
    if (!meals || !data) return;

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

    data.innerHTML = cartoona;
}

if (data) display();

if (name) name.addEventListener("keyup", displaybyname);
if (letter) letter.addEventListener("keyup", displaybyletter);

export async function getMealDetails(id) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await response.json();
    displayLightbox(data.meals[0]);
}

function displayLightbox(meal) {
    if (!lightbox) return;

    document.querySelector(".boxlightimg").src = meal.strMealThumb;
    document.querySelector(".boxlightimg + h2").textContent = meal.strMeal;
    document.querySelector("#lightbox p").textContent = meal.strInstructions;

    document.getElementById("mealArea").textContent = `Area : ${meal.strArea}`;
    document.getElementById("mealCategory").textContent = `Category : ${meal.strCategory}`;

    let recipesContainer = document.getElementById("recipesContainer");
    recipesContainer.innerHTML = "";

    for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim()) {
            recipesContainer.innerHTML += `
            <button class="recipe-badge">${measure} ${ingredient}</button>`;
        }
    }

    lightbox.classList.add("active");
}

if (data) {
    data.addEventListener("click", function (e) {
        let card = e.target.closest(".mealcard");
        if (!card) return;
        getMealDetails(card.dataset.id);
    });
}

if (lightbox) {
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            lightbox.classList.remove("active");
        }
    });
}











