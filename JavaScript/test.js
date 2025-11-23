// ==================== Lightbox لصفحة search ====================
let searchData = document.getElementById("searchdata");
let lightbox = document.getElementById("lightbox");

// event delegation للـ mealcard
searchData.addEventListener("click", function(e) {
    let card = e.target.closest(".mealcard");
    if (!card) return;

    // في search.js ما فيش data-id، نقدر نرسل ID عن طريق البحث من API
    let img = card.querySelector("img");
    let mealName = card.querySelector("h3").textContent;

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`)
        .then(res => res.json())
        .then(data => {
            let meal = data.meals[0];
            displayLightbox(meal);
        });
});

// نفس دوال Lightbox من قبل
function displayLightbox(meal) {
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
        if (ingredient && ingredient.trim() !== "") {
            recipesContainer.innerHTML += `<button class="recipe-badge">${measure} ${ingredient}</button>`;
        }
    }

    lightbox.classList.add("active");
}

// غلق الـ Lightbox عند الضغط على الخلفية
lightbox.addEventListener("click", function(e) {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});
