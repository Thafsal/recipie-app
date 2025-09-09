document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("recipeForm");
    const searchInput = document.getElementById("search");
    const resultsContainer = document.getElementById("recipeResults");
    const loadingIndicator = document.getElementById("loading");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
            getRecipies(query);
        }
    });

const getRecipies = async (query) => {
    loadingIndicator.style.display = "block"; 

    try {
        const resp = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await resp.json();
        displayRecipes(data.meals);
    } catch (error) {
        console.error(error);
        resultsContainer.innerHTML = `<p style="color: red;">Something went wrong. Please try again.</p>`;
    } finally {
        loadingIndicator.style.display = "none"; 
        
    }
};

    const displayRecipes = (meals) => {
        if (!meals) {
            resultsContainer.innerHTML = `<p>No recipes found.</p>`;
            loadingIndicator.style.display = "none"; 
            return;
        }

        resultsContainer.innerHTML = meals.map(meal => `
            <div class="card">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <div class="card-body">
                    <h5>${meal.strMeal}</h5>
                    <p><strong>Category:</strong> ${meal.strCategory}</p>
                    <p>${meal.strInstructions.substring(0, 150)}...</p>
                    <a href="${meal.strSource || '#'}" target="_blank">View Recipe</a>
                </div>
            </div>
        `).join("");
    };
});
