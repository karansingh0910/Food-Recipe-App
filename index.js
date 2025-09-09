 const food = document.querySelector('.food');
const searchInput = document.getElementById('search');
let recipe = [];

// Fetch data from API
const fetchData = async (area) => {
    food.innerHTML = "<h2>Loading...</h2>";
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    const data = await res.json();
    recipe = data.meals;
    showData(recipe);
};

// Show data in cards
const showData = (meals) => {
    food.innerHTML = "";
    if (!meals) {
        food.innerHTML = "<h2>No Recipes Found</h2>";
        return;
    }
    meals.forEach(meal => {
        const card = document.createElement("div");
        const img = document.createElement("img");
        img.src = meal.strMealThumb;
        const title = document.createElement("h3");
        title.textContent = meal.strMeal;
        card.appendChild(img);
        card.appendChild(title);
        food.appendChild(card);
    });
};

// Search filter
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = recipe.filter(meal =>
        meal.strMeal.toLowerCase().includes(value)
    );
    showData(filtered);
});

// Buttons
document.getElementById("indian").addEventListener("click", () => fetchData("Indian"));
document.getElementById("american").addEventListener("click", () => fetchData("American"));
document.getElementById("russian").addEventListener("click", () => fetchData("Russian"));
document.getElementById("british").addEventListener("click", () => fetchData("British"));
document.getElementById("thai").addEventListener("click", () => fetchData("Thai"));

// Default load
fetchData("Indian");