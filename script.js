// Sample Recipe Data
const recipes = [
    {
        id: 1,
        title: "Creamy Garlic Pasta",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
        time: "30 min",
        servings: 4,
        difficulty: "Easy"
    },
    {
        id: 2,
        title: "Mediterranean Salad",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop",
        time: "15 min",
        servings: 2,
        difficulty: "Easy"
    },
    {
        id: 3,
        title: "Decadent Chocolate Cake",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        time: "60 min",
        servings: 8,
        difficulty: "Medium"
    },
    {
        id: 4,
        title: "Asian Noodle Soup",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
        time: "40 min",
        servings: 4,
        difficulty: "Medium"
    },
    {
        id: 5,
        title: "Fluffy Pancakes with Berries",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
        time: "25 min",
        servings: 4,
        difficulty: "Easy"
    },
    {
        id: 6,
        title: "Grilled Lemon Herb Chicken",
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop",
        time: "35 min",
        servings: 4,
        difficulty: "Easy"
    },
    {
        id: 7,
        title: "Homemade Margherita Pizza",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        time: "45 min",
        servings: 2,
        difficulty: "Medium"
    },
    {
        id: 8,
        title: "Tropical Smoothie Bowl",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop",
        time: "10 min",
        servings: 2,
        difficulty: "Easy"
    }
];

// SVG Icons
const icons = {
    clock: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>`,
    
    servings: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>`,
    
    chef: `<svg class="difficulty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"></path>
        <line x1="6" y1="17" x2="18" y2="17"></line>
    </svg>`,
    
    bookmark: `<svg class="bookmark-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>`
};

// Create Recipe Card
function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.onclick = () => openRecipe(recipe.id);
    
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" class="recipe-card-image">
        <div class="recipe-card-content">
            <div class="recipe-card-header">
                <h3 class="recipe-card-title">${recipe.title}</h3>
                ${icons.bookmark}
            </div>
            <div class="recipe-card-meta">
                <div class="meta-item">
                    ${icons.clock}
                    <span>${recipe.time}</span>
                </div>
                <div class="meta-item">
                    ${icons.servings}
                    <span>${recipe.servings}</span>
                </div>
                <div class="difficulty">
                    ${icons.chef}
                    <span>${recipe.difficulty}</span>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Populate Recipe Grid
function populateRecipeGrid() {
    const grid = document.getElementById('recipeGrid');
    recipes.forEach(recipe => {
        grid.appendChild(createRecipeCard(recipe));
    });
}

// Open Recipe Detail (placeholder - will link to recipe.html later)
function openRecipe(recipeId) {
    // For now, just log - we'll implement navigation later
    console.log('Opening recipe:', recipeId);
    // Later: window.location.href = `recipe.html?id=${recipeId}`;
    alert(`Recipe ${recipeId} clicked! We'll create the recipe detail page next.`);
}

// Add Recipe Button Handler
document.addEventListener('DOMContentLoaded', function() {
    populateRecipeGrid();
    
    const addRecipeBtn = document.querySelector('.add-recipe-btn');
    addRecipeBtn.addEventListener('click', function() {
        alert('Add Recipe form will open here! We need the design for this page.');
    });
    
    // Search functionality (basic)
    const searchInput = document.querySelector('.search-bar input');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.recipe-card');
        
        cards.forEach(card => {
            const title = card.querySelector('.recipe-card-title').textContent.toLowerCase();
            if (title.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
