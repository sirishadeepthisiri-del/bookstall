/* =========================================
   Mobile Navigation Toggle
========================================= */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav-link');

// Open Menu
if(navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Close Menu
if(navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Close Menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

/* =========================================
   Header Background on Scroll
========================================= */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if(window.scrollY >= 50) {
        header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        header.style.padding = '0';
    } else {
        header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
    }
});

/* =========================================
   Active Link Highlighting on Scroll
========================================= */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100; // Offset for fixed header
        const sectionId = current.getAttribute('id');
        const link = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-list a[href*=' + sectionId + ']')?.classList.add('active');
        } else {
            document.querySelector('.nav-list a[href*=' + sectionId + ']')?.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', scrollActive);

/* =========================================
   Dynamic Rendering & Filtering 
========================================= */

// Categories Data
const categories = [
    { name: "School Books", icon: "ph-backpack" },
    { name: "College Books", icon: "ph-student" },
    { name: "Competitive Exam Books", icon: "ph-exam" }, // fallback to book-open if missing
    { name: "Story Books", icon: "ph-book-open" },
    { name: "Novels", icon: "ph-books" },
    { name: "Children's Books", icon: "ph-baby" },
    { name: "General Knowledge", icon: "ph-globe-hemisphere-west" },
    { name: "Stationery", icon: "ph-pencil-line" }
];

// Fallbacks for missing phosphor icons
const iconFallbacks = {
    "ph-exam": "ph-certificate",
    "ph-student": "ph-graduation-cap"
};

const categoryGrid = document.getElementById('category-grid');
const booksGrid = document.getElementById('books-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const noResults = document.getElementById('no-results');

// 1. Render Categories
function renderCategories() {
    if(!categoryGrid) return;
    
    categoryGrid.innerHTML = categories.map(cat => {
        const iconClass = iconFallbacks[cat.icon] || cat.icon;
        return `
            <div class="category-card" onclick="filterByCategory('${cat.name}')">
                <i class="ph ${iconClass} category-icon"></i>
                <h3 class="category-title">${cat.name}</h3>
            </div>
        `;
    }).join('');
}

// Helper for category card clicks
window.filterByCategory = function(categoryName) {
    categoryFilter.value = categoryName;
    // Dispatch change event so the filter logic runs
    categoryFilter.dispatchEvent(new Event('change'));
    // Scroll to books section
    window.location.hash = '#books';
}

// 2. Render Books
function renderBooks(booksToRender) {
    if(!booksGrid) return;

    if (booksToRender.length === 0) {
        booksGrid.classList.add('hidden');
        noResults.classList.remove('hidden');
        return;
    }

    booksGrid.classList.remove('hidden');
    noResults.classList.add('hidden');

    booksGrid.innerHTML = booksToRender.map(book => `
        <div class="book-card">
            <div class="book-img-wrapper">
                <span class="book-category">${book.category}</span>
                <img src="${book.image}" alt="${book.title}">
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">By ${book.author}</p>
                <div class="book-price">₹${book.price}</div>
                <div class="book-actions">
                    <button class="btn btn-outline" onclick="alert('Viewing details for ${book.title}')">View Details</button>
                    <button class="btn btn-primary" onclick="alert('Added ${book.title} to cart!')">Buy Now</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 3. Filter Logic
function handleFilter() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) || 
                              book.author.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderBooks(filteredBooks);
}

// Event Listeners for Filters
if(searchInput) searchInput.addEventListener('input', handleFilter);
if(categoryFilter) categoryFilter.addEventListener('change', handleFilter);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    // Assuming `books` array is globally available from books.js
    if (typeof books !== 'undefined') {
        renderBooks(books);
    }
});
