document.addEventListener('DOMContentLoaded', () => {
    // Sample data for Karnataka tourist places
    const touristPlaces = [
        { name: 'Hampi', category: 'historical', rating: 4.9, description: 'A UNESCO World Heritage Site with ancient temples and ruins of the Vijayanagara Empire.' },
        { name: 'Coorg', category: 'hill-station', rating: 4.7, description: 'Known as the "Scotland of India," famous for its coffee plantations and lush green hills.' },
        { name: 'Gokarna', category: 'beach', rating: 4.6, description: 'A serene coastal town with beautiful beaches and ancient temples.' },
        { name: 'Mysore Palace', category: 'historical', rating: 4.8, description: 'The magnificent royal palace and the official residence of the Wadiyar dynasty.' },
        { name: 'Bandipur National Park', category: 'wildlife', rating: 4.5, description: 'A tiger reserve known for its diverse flora and fauna, including elephants and various bird species.' },
        { name: 'Chikmagalur', category: 'hill-station', rating: 4.6, description: 'A tranquil hill station known as the "Coffee Land of Karnataka" with scenic trekking trails.' },
        { name: 'Jog Falls', category: 'nature', rating: 4.7, description: 'The second-highest plunge waterfall in India, a spectacular sight during the monsoon season.' },
        { name: 'Nandi Hills', category: 'historical', rating: 4.2, description: 'An ancient hill fortress and a popular tourist spot near Bengaluru for sunrise views.' },
    ];

    const placeGrid = document.getElementById('place-grid');
    const favoritesList = document.getElementById('favorites-list');
    const categoryFilter = document.getElementById('category-filter');
    const sortBy = document.getElementById('sort-by');
    
    let currentPlaces = [...touristPlaces];
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    // --- Core Functions ---

    function renderPlaces(placesToRender) {
        placeGrid.innerHTML = '';
        placesToRender.forEach(place => {
            const card = document.createElement('div');
            card.className = 'place-card';
            card.innerHTML = `
                <div class="card-content">
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                    <p class="rating">Rating: ${place.rating} ⭐</p>
                    <p class="category">Type: ${place.category}</p>
                    <button class="add-to-favorites" data-name="${place.name}">Add to Favorites</button>
                </div>
            `;
            placeGrid.appendChild(card);
        });
    }

    function renderFavorites() {
        favoritesList.innerHTML = '';
        if (favorites.length === 0) {
            favoritesList.innerHTML = '<p class="favorites-info">Your favorites list is empty.</p>';
        }
        favorites.forEach(favName => {
            const favItem = document.createElement('li');
            favItem.innerHTML = `
                <span>${favName}</span>
                <button class="remove-favorite" data-name="${favName}">Remove</button>
            `;
            favoritesList.appendChild(favItem);
        });
    }

    function saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }

    function applyFiltersAndSort() {
        const category = categoryFilter.value;
        const sortCriteria = sortBy.value;

        let filtered = [...touristPlaces];

        // Filtering Logic
        if (category !== 'all') {
            filtered = filtered.filter(place => place.category === category);
        }

        // Sorting Logic
        if (sortCriteria === 'alphabetical') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortCriteria === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        renderPlaces(filtered);
    }

    // --- Event Listeners ---

    // Filter and Sort
    categoryFilter.addEventListener('change', applyFiltersAndSort);
    sortBy.addEventListener('change', applyFiltersAndSort);
    
    // Add to Favorites
    placeGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-favorites')) {
            const placeName = e.target.dataset.name;
            if (!favorites.includes(placeName)) {
                favorites.push(placeName);
                saveFavorites();
                renderFavorites();
                alert(`${placeName} has been added to your favorites!`);
            } else {
                alert(`${placeName} is already in your favorites.`);
            }
        }
    });

    // Remove from Favorites
    favoritesList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-favorite')) {
            const placeName = e.target.dataset.name;
            favorites = favorites.filter(name => name !== placeName);
            saveFavorites();
            renderFavorites();
        }
    });

    // Initial load
    applyFiltersAndSort();
    renderFavorites();
});

