const recipeContainer = document.getElementById('recipeContainer');
const modalContent = document.getElementById('modalContent');
const recipeModal = new bootstrap.Modal(document.getElementById('recipeModal'));

//  Initial Load 
window.onload = () => fetchRecipes('');

//  Search Function
async function searchFood() {
    const foodName = document.getElementById('searchInput').value;
    fetchRecipes(foodName);
}

async function fetchRecipes(query) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.size === 0 ? null : await res.json();
    displayRecipes(data.meals);
}


// Fetch and Show Popup (Modal)
async function loadDetails(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    const meal = data.meals[0];

    // <div class="modal-header">
    //     <h5 class="modal-title">${meal.strMeal}</h5>
    //     <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
    // </div>
    modalContent.innerHTML = `
        <div class="modal-body">
            <img  src="${meal.strMealThumb}" class="model-image img-fluid rounded mb-3" alt="">
            <h6>Category: <span class="badge bg-info">${meal.strCategory}</span></h6>
            <h6>Area: <span class="badge bg-secondary">${meal.strArea}</span></h6>
            <p class="mt-3 truncate-text"><strong>Instructions:</strong><br>${meal.strInstructions}</p>
        </div>
        <div class="modal-footer">
            <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">Watch Video</a>
            <button type="button" class="btn load-details" data-bs-dismiss="modal">Close</button>
        </div>
    `;
    recipeModal.show();
}



// --- Loading Effect Logic ---
function toggleLoader(show) {
    if (show) {
        loader.classList.remove('d-none');
        recipeContainer.style.opacity = "0.3"; // Dim the background
    } else {
        loader.classList.add('d-none');
        recipeContainer.style.opacity = "1";
    }
}


async function fetchRecipes(query) {
    toggleLoader(true); // Start Loading
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await res.json();
        displayRecipes(data.meals);
    } catch (error) {
        console.error("Error fetching data:", error);
    } finally {
        toggleLoader(false); // Stop Loading
    }
}



document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        searchFood();
    }
});


function displayRecipes(meals) {
    recipeContainer.innerHTML = "";
    if (!meals) {
        recipeContainer.innerHTML = `
            <div class="text-center w-100 py-5">
                <i class="fa-solid fa-utensils fa-3x mb-3 text-muted"></i>
                <h3>No recipes found. Try again!</h3>
            </div>`;
        return;
    }

    meals.forEach(meal => {
        const div = document.createElement('div');
        div.classList.add('col');
        div.innerHTML = `
            <div class="card h-100 border-0 shadow-sm">
                <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                <div class="card-body">
                    <h5 class="card-title fw-bold">${meal.strMeal}</h5>
                    <p class="card-text text-muted small" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                        ${meal.strInstructions}
                    </p>
                    </div>
                    <div class="card-footer bg-white border-0 d-flex justify-content-end">
                    <button onclick="loadDetails('${meal.idMeal}')" class="btn load-details btn-warning fw-bold color-white">
                        VIEW DETAILS 
                    </button>
                </div>
            </div>
        `;
        recipeContainer.appendChild(div);
    });
}

const loader = document.getElementById('loader');
const backToTopBtn = document.getElementById("btn-back-to-top");
// --- Back to Top Logic ---
window.onscroll = function () {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
};

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});