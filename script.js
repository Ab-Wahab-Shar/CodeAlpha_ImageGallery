// Complete array of images with all categories properly assigned
const images = [
    // NATURE IMAGES (6 images)
    { id: 1, src: "https://picsum.photos/id/104/400/400", title: "Mountain Lake", category: "nature", description: "Beautiful mountain landscape" },
    { id: 2, src: "https://picsum.photos/id/15/400/400", title: "Forest Path", category: "nature", description: "Peaceful forest trail" },
    { id: 3, src: "https://picsum.photos/id/42/400/400", title: "Piano in Nature", category: "nature", description: "Piano surrounded by nature" },
    { id: 4, src: "https://picsum.photos/id/119/400/400", title: "Mountain Peak", category: "nature", description: "Snow-capped mountain peak" },
    { id: 5, src: "https://picsum.photos/id/100/400/400", title: "Pink Flowers", category: "nature", description: "Beautiful pink flowers" },
    { id: 6, src: "https://picsum.photos/id/96/400/400", title: "Waterfall", category: "nature", description: "Cascading waterfall" },
    
    // CITY IMAGES (5 images)
    { id: 7, src: "https://picsum.photos/id/20/400/400", title: "Urban Architecture", category: "city", description: "Modern city buildings" },
    { id: 8, src: "https://picsum.photos/id/26/400/400", title: "Venice Canal", category: "city", description: "Beautiful Venice canal" },
    { id: 9, src: "https://picsum.photos/id/58/400/400", title: "Street Art", category: "city", description: "Colorful street art" },
    { id: 10, src: "https://picsum.photos/id/60/400/400", title: "City Night", category: "city", description: "City skyline at night" },
    { id: 11, src: "https://picsum.photos/id/91/400/400", title: "Train Station", category: "city", description: "Historic train station" },
    
    // ANIMALS IMAGES (5 images)
    { id: 12, src: "https://picsum.photos/id/169/400/400", title: "Cute Puppy", category: "animals", description: "Adorable puppy" },
    { id: 13, src: "https://picsum.photos/id/64/400/400", title: "Cute Cat", category: "animals", description: "Fluffy cat" },
    { id: 14, src: "https://picsum.photos/id/102/400/400", title: "Forest Deer", category: "animals", description: "Beautiful deer" },
    { id: 15, src: "https://picsum.photos/id/17/400/400", title: "White Goose", category: "animals", description: "White goose in nature" },
    { id: 16, src: "https://picsum.photos/id/107/400/400", title: "Wild Horses", category: "animals", description: "Horses running" }
];

// DOM Elements
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const closeBtn = document.getElementById('closeBtn');
const counter = document.getElementById('counter');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentIndex = 0;
let currentFilter = 'all';
let filteredImages = [...images];

// Function to get category icon
function getCategoryIcon(category) {
    switch(category) {
        case 'nature': return '🌿';
        case 'city': return '🏙️';
        case 'animals': return '🐕';
        default: return '📷';
    }
}

// Display gallery images
function displayGallery() {
    // Filter images based on selected category
    if (currentFilter === 'all') {
        filteredImages = [...images];
    } else {
        filteredImages = images.filter(img => img.category === currentFilter);
    }
    
    // Clear gallery
    gallery.innerHTML = '';
    
    // Check if no images in category
    if (filteredImages.length === 0) {
        gallery.innerHTML = '<div class="no-images">No images in this category 😢</div>';
        return;
    }
    
    // Create and display each image with animation
    filteredImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.title;
        img.loading = 'lazy';
        
        const titleDiv = document.createElement('div');
        titleDiv.className = 'image-title';
        titleDiv.textContent = image.title;
        
        const categoryBadge = document.createElement('div');
        categoryBadge.className = 'image-category';
        categoryBadge.textContent = `${getCategoryIcon(image.category)} ${image.category}`;
        
        galleryItem.appendChild(img);
        galleryItem.appendChild(titleDiv);
        galleryItem.appendChild(categoryBadge);
        
        // Add click event to open lightbox
        galleryItem.addEventListener('click', () => {
            openLightbox(index);
        });
        
        gallery.appendChild(galleryItem);
        
        // Add staggered animation
        setTimeout(() => {
            galleryItem.style.opacity = '1';
        }, index * 50);
    });
}

// Open lightbox with specific image
function openLightbox(index) {
    if (filteredImages.length === 0) return;
    
    currentIndex = index;
    const image = filteredImages[currentIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    lightbox.style.display = 'flex';
    updateCounter();
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
}

// Update image counter with category info
function updateCounter() {
    const currentImage = filteredImages[currentIndex];
    counter.textContent = `${currentIndex + 1} / ${filteredImages.length} • ${getCategoryIcon(currentImage.category)} ${currentImage.category}`;
}

// Next image function
function nextImage() {
    if (filteredImages.length === 0) return;
    
    if (currentIndex < filteredImages.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0; // Loop back to first
    }
    
    const image = filteredImages[currentIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    updateCounter();
    
    // Add smooth transition effect
    lightboxImage.style.animation = 'none';
    setTimeout(() => {
        lightboxImage.style.animation = 'zoomIn 0.3s ease';
    }, 10);
}

// Previous image function
function prevImage() {
    if (filteredImages.length === 0) return;
    
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = filteredImages.length - 1; // Loop to last
    }
    
    const image = filteredImages[currentIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    updateCounter();
    
    // Add smooth transition effect
    lightboxImage.style.animation = 'none';
    setTimeout(() => {
        lightboxImage.style.animation = 'zoomIn 0.3s ease';
    }, 10);
}

// Close lightbox
function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'ArrowRight' || e.key === 'Right') {
            nextImage();
        } else if (e.key === 'ArrowLeft' || e.key === 'Left') {
            prevImage();
        } else if (e.key === 'Escape' || e.key === 'Esc') {
            closeLightbox();
        }
    }
});

// Filter functionality
function setActiveFilter(selectedFilter) {
    filterBtns.forEach(btn => {
        if (btn.getAttribute('data-filter') === selectedFilter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Update button counts
function updateButtonCounts() {
    const natureCount = images.filter(img => img.category === 'nature').length;
    const cityCount = images.filter(img => img.category === 'city').length;
    const animalsCount = images.filter(img => img.category === 'animals').length;
    const totalCount = images.length;
    
    filterBtns.forEach(btn => {
        const filter = btn.getAttribute('data-filter');
        if (filter === 'all') {
            btn.textContent = `📸 All Photos (${totalCount})`;
        } else if (filter === 'nature') {
            btn.textContent = `🌿 Nature (${natureCount})`;
        } else if (filter === 'city') {
            btn.textContent = `🏙️ City (${cityCount})`;
        } else if (filter === 'animals') {
            btn.textContent = `🐕 Animals (${animalsCount})`;
        }
    });
}

// Add event listeners to filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filterValue = btn.getAttribute('data-filter');
        currentFilter = filterValue;
        setActiveFilter(currentFilter);
        displayGallery();
        
        // Close lightbox if open when changing filter
        if (lightbox.style.display === 'flex') {
            closeLightbox();
        }
    });
});

// Event listeners for lightbox controls
nextBtn.addEventListener('click', nextImage);
prevBtn.addEventListener('click', prevImage);
closeBtn.addEventListener('click', closeLightbox);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Initialize gallery and update buttons
updateButtonCounts();
displayGallery();

// Log for debugging
console.log('Gallery initialized with', images.length, 'images');
console.log('Categories: Nature (6), City (5), Animals (5)');