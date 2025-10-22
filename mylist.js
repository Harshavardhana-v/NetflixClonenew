document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const myListGrid = document.getElementById('myListContent');
  const searchInput = document.getElementById('searchMyList');
  const sortButtons = document.querySelectorAll('.sort-btn');
  const modal = document.getElementById('itemModal');
  const closeModal = document.querySelector('.close-modal');
  const modalBody = document.querySelector('.modal-body');
  
  // Sample data for recommendations (in a real app, this would come from an API)
  const recommendations = [
    { 
      id: 'rec1', 
      title: 'Stranger Things', 
      type: 'TV Show', 
      year: '2016', 
      genre: 'Sci-Fi', 
      image: './images/st2.jpg',
      description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.'
    },
    { 
      id: 'rec2', 
      title: 'The Witcher', 
      type: 'TV Show', 
      year: '2019', 
      genre: 'Fantasy', 
      image: 'https://m.media-amazon.com/images/M/MV5BN2EyZjNmZTUtOTY5ZS00OTc0LTkwYjYtYzVhMTkxM2NkODkyXkEyXkFqcGdeQXVyNjUwNzk3NDc@._V1_.jpg',
      description: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.'
    },
    { 
      id: 'rec3', 
      title: 'Money Heist', 
      type: 'TV Show', 
      year: '2017', 
      genre: 'Crime', 
      image: './images/mh.webp',
      description: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.'
    },
    { 
      id: 'rec4', 
      title: 'Dark', 
      type: 'TV Show', 
      year: '2017', 
      genre: 'Mystery', 
      image: './images/ds2.jpg',
      description: 'A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.'
    },
    { 
      id: 'rec5', 
      title: 'Narcos', 
      type: 'TV Show', 
      year: '2015', 
      genre: 'Crime', 
      image: './images/ns.jpg',
      description: 'The true story of Colombia\'s infamously violent and powerful drug cartels fuels this gritty gangster drama series.'
    },
    { 
      id: 'rec6', 
      title: 'The Queen\'s Gambit', 
      type: 'Limited Series', 
      year: '2020', 
      genre: 'Drama', 
      image: 'https://m.media-amazon.com/images/M/MV5BM2EwMmRhMmUtMzBmMS00ZDQ3LTg4OGEtNjlkODk3ZTMxMmJlXkEyXkFqcGdeQXVyMjM5ODk1NDU@._V1_.jpg',
      description: 'In a 1950s orphanage, a young girl reveals an astonishing talent for chess and begins an unlikely journey to stardom while grappling with addiction.'
    },
    { 
      id: 'rec7', 
      title: 'The Crown', 
      type: 'TV Show', 
      year: '2016', 
      genre: 'Drama', 
      image: 'https://m.media-amazon.com/images/M/MV5BZTE1NjZlYzgtNjgzNC00N2Q1LTg3NDAtYjU2MzJmNjVlY2NjXkEyXkFqcGdeQXVyNDU4MDQ0MjM@._V1_.jpg',
      description: 'This drama follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the second half of the 20th century.'
    },
    { 
      id: 'rec8', 
      title: 'Breaking Bad', 
      type: 'TV Show', 
      year: '2008', 
      genre: 'Crime', 
      image: 'https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_.jpg',
      description: 'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family\'s future.'
    },
    { 
      id: 'rec9', 
      title: 'The Mandalorian', 
      type: 'TV Show', 
      year: '2019', 
      genre: 'Sci-Fi', 
      image: 'https://m.media-amazon.com/images/M/MV5BZDhlMzY0ZGItZTcyNS00ZTAxLWIyMmYtZGQ2ODg5OWZiYmJkXkEyXkFqcGdeQXVyODkzNTgxMDg@._V1_.jpg',
      description: 'After the fall of the Empire, a lone gunfighter makes his way through the lawless galaxy.'
    },
    { 
      id: 'rec10', 
      title: 'Bridgerton', 
      type: 'TV Show', 
      year: '2020', 
      genre: 'Romance', 
      image: 'https://m.media-amazon.com/images/M/MV5BYjY0ODY0YjAtNDM1YS00YjI0LWIyZjItOWQ1Y2Q3NzU0M2Q5XkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_.jpg',
      description: 'The eight close-knit siblings of the Bridgerton family look for love and happiness in London high society.'
    },
    { 
      id: 'rec11', 
      title: 'The Umbrella Academy', 
      type: 'TV Show', 
      year: '2019', 
      genre: 'Action', 
      image: 'https://m.media-amazon.com/images/M/MV5BOTdlODM0MTAtMzRiYy00MjQxLTk0OTAtODc0NGU5YmY0N2IyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg',
      description: 'A family of former child heroes, now grown apart, must reunite to continue to protect the world.'
    },
    { 
      id: 'rec12', 
      title: 'The Sandman', 
      type: 'TV Show', 
      year: '2022', 
      genre: 'Fantasy', 
      image: 'https://m.media-amazon.com/images/M/MV5BZTM0ZGJlNTMtZmIyYS00YzEwLTkyZWItYmJhNzA1YzFkYjAzXkEyXkFqcGdeQXVyMTYzMDM0NTU@._V1_.jpg',
      description: 'Upon escaping after decades of imprisonment by a mortal wizard, Dream, the personification of dreams, sets about to reclaim his lost equipment.'
    }
  ];

  // Initialize the page
  function init() {
    loadMyList();
    loadRecommendations();
    setupEventListeners();
    checkEmptyState();
  }

  // Load user's my list from localStorage
  function loadMyList() {
    const myList = JSON.parse(localStorage.getItem('netflixMyList')) || [];
    displayMyList(myList);
  }

  // Display the user's my list
  function displayMyList(items) {
    // If no items, show empty state
    if (!items || items.length === 0) {
      myListGrid.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-tv"></i>
          <h2>Your list is empty</h2>
          <p>Add shows and movies to your list to watch them later</p>
          <a href="index.html" class="btn-browse">Browse Popular Shows</a>
        </div>
      `;
      return;
    }

    // Filter items if search query exists
    const searchQuery = searchInput.value.toLowerCase();
    const filteredItems = searchQuery 
      ? items.filter(item => item.title.toLowerCase().includes(searchQuery))
      : items;

    // If no results after filtering
    if (filteredItems.length === 0) {
      myListGrid.innerHTML = `
        <div class="no-results">
          <i class="fas fa-search"></i>
          <h3>No results found</h3>
          <p>We couldn't find any items matching "${searchQuery}"</p>
          <button class="btn-browse" id="clearSearch">Clear Search</button>
        </div>
      `;
      document.getElementById('clearSearch').addEventListener('click', () => {
        searchInput.value = '';
        loadMyList();
      });
      return;
    }

    // Sort items based on active sort option
    const activeSort = document.querySelector('.sort-btn.active').dataset.sort;
    const sortedItems = sortItems([...filteredItems], activeSort);

    // Generate HTML for each item in the list
    myListGrid.innerHTML = sortedItems.map(item => `
      <div class="mylist-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="mylist-item-info">
          <h3>${item.title}</h3>
          <p>${item.type} • ${item.year} • ${item.genre}</p>
          <div class="mylist-item-actions">
            <button class="btn-action" title="Play"><i class="fas fa-play"></i></button>
            <button class="btn-action btn-remove" title="Remove from My List"><i class="fas fa-times"></i></button>
            <button class="btn-action" title="More info"><i class="fas fa-info-circle"></i></button>
          </div>
        </div>
      </div>
    `).join('');

    // Add event listeners to the new elements
    document.querySelectorAll('.mylist-item').forEach(item => {
      // Play button
      item.querySelector('.fa-play').closest('button').addEventListener('click', (e) => {
        e.stopPropagation();
        // In a real app, this would play the content
        alert('Play: ' + item.querySelector('h3').textContent);
      });

      // Remove button
      item.querySelector('.btn-remove').addEventListener('click', (e) => {
        e.stopPropagation();
        const itemId = item.dataset.id;
        removeFromMyList(itemId);
      });

      // Info button
      item.querySelector('.fa-info-circle').closest('button').addEventListener('click', (e) => {
        e.stopPropagation();
        const itemId = item.dataset.id;
        const itemData = items.find(i => i.id === itemId);
        if (itemData) showItemDetails(itemData);
      });

      // Click on item
      item.addEventListener('click', () => {
        const itemId = item.dataset.id;
        const itemData = items.find(i => i.id === itemId);
        if (itemData) showItemDetails(itemData);
      });
    });
  }

  // Load and display recommendations
  function loadRecommendations() {
    const recommendationsGrid = document.getElementById('recommendations');
    if (!recommendationsGrid) return;

    recommendationsGrid.innerHTML = recommendations.map(item => `
      <div class="recommendation-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="recommendation-overlay">
          <h4>${item.title}</h4>
          <button class="btn-action btn-add" title="Add to My List"><i class="fas fa-plus"></i></button>
        </div>
      </div>
    `).join('');

    // Add event listeners to recommendation items
    document.querySelectorAll('.recommendation-item').forEach(item => {
      // Add to My List button
      item.querySelector('.btn-add').addEventListener('click', (e) => {
        e.stopPropagation();
        const itemId = item.dataset.id;
        const itemData = recommendations.find(i => i.id === itemId);
        if (itemData) addToMyList(itemData);
      });

      // Click on item
      item.addEventListener('click', () => {
        const itemId = item.dataset.id;
        const itemData = recommendations.find(i => i.id === itemId);
        if (itemData) showItemDetails(itemData);
      });
    });
  }

  // Sort items based on the selected option
  function sortItems(items, sortBy) {
    switch (sortBy) {
      case 'title':
        return items.sort((a, b) => a.title.localeCompare(b.title));
      case 'rating':
        return items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case 'recent':
      default:
        return items.sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
    }
  }

  // Add an item to My List
  function addToMyList(item) {
    const myList = JSON.parse(localStorage.getItem('netflixMyList')) || [];
    
    // Check if item already exists in the list
    const exists = myList.some(i => i.id === item.id);
    if (exists) {
      showNotification('This item is already in your list');
      return;
    }

    // Add the item with current date
    const itemWithDate = {
      ...item,
      addedDate: new Date().toISOString()
    };

    myList.unshift(itemWithDate);
    localStorage.setItem('netflixMyList', JSON.stringify(myList));
    
    showNotification('Added to My List');
    loadMyList();
  }

  // Remove an item from My List
  function removeFromMyList(itemId) {
    let myList = JSON.parse(localStorage.getItem('netflixMyList')) || [];
    myList = myList.filter(item => item.id !== itemId);
    localStorage.setItem('netflixMyList', JSON.stringify(myList));
    
    showNotification('Removed from My List');
    loadMyList();
  }

  // Show item details in modal
  function showItemDetails(item) {
    modalBody.innerHTML = `
      <div class="modal-poster" style="background-image: url('${item.image}');">
        <div class="modal-poster-content">
          <h2>${item.title}</h2>
          <div class="modal-actions">
            <button class="btn-play"><i class="fas fa-play"></i> Play</button>
            <button class="btn-action"><i class="fas fa-plus"></i></button>
            <button class="btn-action"><i class="fas fa-thumbs-up"></i></button>
          </div>
        </div>
      </div>
      <div class="modal-info">
        <div class="meta">
          <span>${item.year}</span>
          <span>${item.genre}</span>
          <span>${item.type}</span>
        </div>
        <p>${item.description || 'No description available.'}</p>
      </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  // Show notification
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 3000);
  }

  // Check if the list is empty and show/hide empty state
  function checkEmptyState() {
    const myList = JSON.parse(localStorage.getItem('netflixMyList')) || [];
    const emptyState = document.querySelector('.empty-state');
    
    if (myList.length === 0 && !searchInput.value) {
      if (!emptyState) {
        myListGrid.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-tv"></i>
            <h2>Your list is empty</h2>
            <p>Add shows and movies to your list to watch them later</p>
            <a href="index.html" class="btn-browse">Browse Popular Shows</a>
          </div>
        `;
      }
    } else if (emptyState && myList.length > 0) {
      loadMyList();
    }
  }

  // Set up event listeners
  function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', () => {
      loadMyList();
    });

    // Sort buttons
    sortButtons.forEach(button => {
      button.addEventListener('click', () => {
        sortButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        loadMyList();
      });
    });

    // Close modal
    closeModal.addEventListener('click', () => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Initialize the page
  init();
});

// Function to add to My List from other pages
function addToMyListFromPage(item) {
  const myList = JSON.parse(localStorage.getItem('netflixMyList')) || [];
  
  // Check if item already exists in the list
  const exists = myList.some(i => i.id === item.id);
  if (exists) {
    showNotification('This item is already in your list');
    return false;
  }

  // Add the item with current date
  const itemWithDate = {
    ...item,
    addedDate: new Date().toISOString()
  };

  myList.unshift(itemWithDate);
  localStorage.setItem('netflixMyList', JSON.stringify(myList));
  
  showNotification('Added to My List');
  return true;
}

// Function to show notification
function showNotification(message) {
  // Check if notification already exists
  let notification = document.querySelector('.notification');
  
  if (!notification) {
    notification = document.createElement('div');
    notification.className = 'notification';
    document.body.appendChild(notification);
  }
  
  notification.textContent = message;
  notification.classList.add('show');
  
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Add CSS for notification if not already added
if (!document.getElementById('notification-style')) {
  const style = document.createElement('style');
  style.id = 'notification-style';
  style.textContent = `
    .notification {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 14px;
      z-index: 1000;
      opacity: 0;
      transition: opacity 0.3s ease, transform 0.3s ease;
      pointer-events: none;
    }
    
    .notification.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  `;
  document.head.appendChild(style);
}
