import { getMealDetails } from "./main.js";
let searchdata=document.getElementById("searchdata");

export async function searchByName(){
let name = document.getElementById("searchbyname");

    let response =await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name.value}`);
    let data= await response.json();
    return data.meals;
}
export async function searchByLetter() {
let letter=document.getElementById("searchbyfirstletter");
    let char = letter.value.trim();
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${char}`);
    let data = await response.json();
    return data.meals;
}
export async function displaybyname() {
    let meals = await searchByName(); 
        if (!meals) {
        searchdata.innerHTML = "<h2 class='text-white text-center'>No results found</h2>";
        return;
    }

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
            </div>
        `;
    }
   searchdata.innerHTML = cartoona;  
}
export async function displaybyletter() {
    let meals = await searchByLetter(); 
        if (!meals) {
        searchdata.innerHTML = "<h2 class='text-white text-center'>No results found</h2>";
        return;
    }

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
            </div>
        `;
    }
    

    searchdata.innerHTML = cartoona;
    
}
document.addEventListener("click", (e) => {
    const card = e.target.closest(".mealcard");
    if (card) {
        const id = card.getAttribute("data-id");
        getMealDetails(id);
    }
});


