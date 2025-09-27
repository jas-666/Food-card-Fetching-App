const input = document.getElementById("countryinput");
const button = document.getElementById("searchBtn");
const container = document.getElementById("cardsContainer");
const loading = document.getElementById("loading");
const noResults = document.getElementById("noResults");

async function fetchMeals() {
    const country = input.value.trim();
    container.innerHTML = "";
    noResults.classList.add("hidden");

    if (!country) return alert("Please enter a country name!");

    loading.style.display = "block";

    try {
        const res = await fetch ( `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}` );
        const data = await res.json();
        loading.style.display = "none";

        if (!data.meals) {
            noResults.classList.remove("hidden");
            return;
        }

        data.meals.forEach(food => {
            container.innerHTML += `<div class="card">
                <img class="img" src="${food.strMealThumb}" alt="${food.strMeal}"/>
                <h2 class="title">${food.strMeal}</h2>
            </div>`;
        });
    } catch (err) {
        loading.style.display = "none";
        alert("Error fetching meals. Try again.");
        console.error(err);
    }
}

button.onclick = fetchMeals;
input.addEventListener("keydown", e => {
    if (e.key === "Enter") fetchMeals();
});