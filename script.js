// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initMobileMenu();
    initSmoothScrolling();
    initAnimations();
    initMusicPlayer();
    initEnhancedAudioPlayers();
    initContactForm();
    initLoadingAnimation();
    initSearchForm();
    initBackToTop();
    initHeaderSearch();
    initGenreNavigation();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-list');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('mobile-nav');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('mobile-nav');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loading');
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    document.querySelectorAll('section, .music-card, .beat-card, .team-member').forEach(el => {
        observer.observe(el);
    });
}

// Genre Navigation
function initGenreNavigation() {
    const genreTabs = document.querySelectorAll('.genre-tab');
    
    genreTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all tabs
            genreTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get target section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Scroll to section with offset
                const headerOffset = 120;
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Music Player Functionality
function initMusicPlayer() {
    // Keep track of currently playing audio
    let currentAudio = null;
    let currentCard = null;
    
    // Play button functionality
    document.querySelectorAll('.play-btn, .control-btn.play-pause-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Find the parent music card
            const card = this.closest('.music-card');
            if (!card) return;
            
            // Find the audio element within the card
            const audio = card.querySelector('.beat-audio');
            if (!audio) return;
            
            // If clicking the same audio that's playing, pause it
            if (currentAudio === audio && !audio.paused) {
                pauseAudio(audio, card);
                return;
            }
            
            // If there's another audio playing, pause it
            if (currentAudio && !currentAudio.paused) {
                pauseAudio(currentAudio, currentCard);
            }
            
            // Play the clicked audio
            playAudio(audio, card);
        });
    });
    
    // Heart/Like button functionality
    document.querySelectorAll('.control-btn.like-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const heartIcon = this.querySelector('.fa-heart');
            
            if (heartIcon.classList.contains('fas')) {
                heartIcon.classList.remove('fas');
                heartIcon.classList.add('far');
                this.classList.remove('liked');
            } else {
                heartIcon.classList.remove('far');
                heartIcon.classList.add('fas');
                this.classList.add('liked');
            }
        });
    });
    
    // Share button functionality
    document.querySelectorAll('.control-btn.share-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Beat shared successfully!', 'success');
        });
    });
    
    // Audio event listeners
    document.querySelectorAll('.beat-audio').forEach(audio => {
        // When audio ends, reset the UI
        audio.addEventListener('ended', function() {
            const card = this.closest('.music-card');
            if (card) {
                pauseAudio(this, card);
            }
        });
        
        // Update progress bar as audio plays
        audio.addEventListener('timeupdate', function() {
            updateProgress(this);
        });
        
        // Handle audio errors
        audio.addEventListener('error', function() {
            showNotification('Error playing audio. Please try again.', 'error');
            const card = this.closest('.music-card');
            if (card) {
                pauseAudio(this, card);
            }
        });
    });
    
    // Progress bar click functionality
    document.querySelectorAll('.audio-progress').forEach(progress => {
        progress.addEventListener('click', function(e) {
            const audio = this.closest('.music-card').querySelector('.beat-audio');
            if (!audio) return;
            
            const progressBar = this.querySelector('.progress-bar');
            const pos = (e.pageX - this.getBoundingClientRect().left - window.scrollX) / this.offsetWidth;
            audio.currentTime = pos * audio.duration;
            updateProgress(audio);
        });
    });
    
    // Volume control
    document.querySelectorAll('.volume-slider').forEach(slider => {
        slider.addEventListener('input', function() {
            const audio = this.closest('.music-card').querySelector('.beat-audio');
            if (audio) {
                audio.volume = this.value / 100;
            }
        });
    });
    
    // Function to play audio
    function playAudio(audio, card) {
        // Reset all cards
        document.querySelectorAll('.music-card').forEach(c => {
            c.classList.remove('playing');
            const playBtn = c.querySelector('.play-btn, .control-btn.play-pause-btn');
            if (playBtn) {
                const icon = playBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                }
            }
        });
        
        // Play the selected audio
        audio.play().then(() => {
            currentAudio = audio;
            currentCard = card;
            
            // Update UI for playing state
            card.classList.add('playing');
            const playBtn = card.querySelector('.play-btn, .control-btn.play-pause-btn');
            if (playBtn) {
                const icon = playBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                }
            }
        }).catch(error => {
            showNotification('Error playing audio: ' + error.message, 'error');
        });
    }
    
    // Function to pause audio
    function pauseAudio(audio, card) {
        audio.pause();
        currentAudio = null;
        currentCard = null;
        
        // Update UI for paused state
        card.classList.remove('playing');
        const playBtn = card.querySelector('.play-btn, .control-btn.play-pause-btn');
        if (playBtn) {
            const icon = playBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
            }
        }
    }
    
    // Function to update progress bar
    function updateProgress(audio) {
        const progress = audio.closest('.music-card').querySelector('.audio-progress');
        if (progress) {
            const progressBar = progress.querySelector('.progress-bar');
            const percentage = (audio.currentTime / audio.duration) * 100;
            if (progressBar) {
                progressBar.style.width = percentage + '%';
            }
            
            // Update time display
            const timeDisplay = progress.closest('.music-card').querySelector('.time-display');
            if (timeDisplay) {
                const currentTime = formatTime(audio.currentTime);
                const duration = formatTime(audio.duration || 0);
                timeDisplay.innerHTML = `<span>${currentTime}</span><span>${duration}</span>`;
            }
        }
    }
    
    // Function to format time (mm:ss)
    function formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }
    
    // Buy Now buttons
    document.querySelectorAll('.btn').forEach(btn => {
        if (btn.textContent.includes('Buy Now') || btn.textContent.includes('Preview')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add loading state
                const originalText = this.textContent;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                this.disabled = true;
                
                // Simulate processing
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    
                    // Show success message
                    showNotification(
                        originalText.includes('Buy') ? 'Purchase successful!' : 'Preview started!',
                        'success'
                    );
                }, 2000);
            });
        }
    });
}

// Enhanced Audio Players
function initEnhancedAudioPlayers() {
    // Add keyboard support for audio controls
    document.addEventListener('keydown', function(e) {
        // Spacebar to play/pause
        if (e.code === 'Space') {
            const activeElement = document.activeElement;
            if (activeElement && activeElement.classList.contains('music-card')) {
                const playBtn = activeElement.querySelector('.play-btn, .control-btn.play-pause-btn');
                if (playBtn) {
                    playBtn.click();
                    e.preventDefault();
                }
            }
        }
    });
    
    // Add focus styles for accessibility
    document.querySelectorAll('.music-card').forEach(card => {
        card.addEventListener('focus', function() {
            this.style.outline = '2px solid #00d4ff';
            this.style.outlineOffset = '2px';
        });
        
        card.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Validate form
            if (!name || !email || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Reset form
                this.reset();
                
                // Show success message
                showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            }, 2000);
        });
    }
}

// Header Search Functionality
function initHeaderSearch() {
    const searchForm = document.getElementById('headerSearchForm');
    const searchInput = document.getElementById('headerSearchInput');
    
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.trim();
            
            if (searchTerm) {
                // In a real application, this would perform an actual search
                // For now, we'll just show a notification
                showNotification(`Searching for: ${searchTerm}`, 'info');
                searchInput.value = '';
            }
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Add close functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Loading Animation
function initLoadingAnimation() {
    // Add loading class to elements as they come into view
    const elements = document.querySelectorAll('section, .music-card, .beat-card, .team-member');
    
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('loading');
        }, index * 100);
    });
}

// Search Form Functionality
function initSearchForm() {
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.querySelector('.search-results');
    
    // Sample data for search
    const searchData = [
        { type: 'beat', title: 'Hip Hop Beat #1', artist: 'DJ MixMaster', category: 'Hip Hop', price: 'MK20,000' },
        { type: 'beat', title: 'Trap Beat #2', artist: 'BeatMaker Pro', category: 'Trap', price: 'MK15,000' },
        { type: 'beat', title: 'R&B Vibes', artist: 'SoulBeats', category: 'R&B', price: 'MK12,000' },
        { type: 'beat', title: 'Premium Hip Hop Beat', artist: 'Urban Sounds', category: 'Hip Hop', price: 'MK20,000' },
        { type: 'beat', title: 'Melodic Trap Beat', artist: 'MelodyMaker', category: 'Trap', price: 'MK15,000' },
        { type: 'beat', title: 'Chill Lo-Fi Beat', artist: 'ChillVibes', category: 'Lo-Fi', price: 'MK12,000' },
        { type: 'artist', title: 'DJ MixMaster', artist: 'Producer', category: 'Hip Hop Specialist', price: '' },
        { type: 'artist', title: 'BeatMaker Pro', artist: 'Producer', category: 'Trap & Hip Hop', price: '' },
        { type: 'artist', title: 'SoulBeats', artist: 'Producer', category: 'R&B & Soul', price: '' },
        { type: 'genre', title: 'Hip Hop', artist: '15 beats available', category: 'Genre', price: '' },
        { type: 'genre', title: 'Trap', artist: '12 beats available', category: 'Genre', price: '' },
        { type: 'genre', title: 'R&B', artist: '8 beats available', category: 'Genre', price: '' },
        { type: 'genre', title: 'Lo-Fi', artist: '6 beats available', category: 'Genre', price: '' }
    ];
    
    if (searchForm && searchInput && searchResults) {
        // Search input event listener
        searchInput.addEventListener('input', function() {
            const query = this.value.trim().toLowerCase();
            
            if (query.length === 0) {
                hideSearchResults();
                return;
            }
            
            if (query.length >= 2) {
                performSearch(query, searchData);
            }
        });
        
        // Form submit handler
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            
            if (query) {
                showNotification(`Searching for "${query}"...`, 'success');
                searchInput.blur();
            }
        });
        
        // Hide results when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchForm.contains(e.target)) {
                hideSearchResults();
            }
        });
    }
    
    function performSearch(query, data) {
        const results = data.filter(item => 
            item.title.toLowerCase().includes(query) ||
            item.artist.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
        
        displaySearchResults(results, query);
    }
    
    function displaySearchResults(results, query) {
        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="search-no-results">
                    <i class="fas fa-search" style="margin-bottom: 10px; font-size: 2rem; color: #666;"></i>
                    <p>No results found for "${query}"</p>
                    <p style="font-size: 0.8rem; margin-top: 5px;">Try searching for beats, artists, or genres</p>
                </div>
            `;
        } else {
            // Group results by type
            const groupedResults = {
                beats: results.filter(r => r.type === 'beat'),
                artists: results.filter(r => r.type === 'artist'),
                genres: results.filter(r => r.type === 'genre')
            };
            
            let html = '';
            
            // Display beats
            if (groupedResults.beats.length > 0) {
                html += '<div class="search-category">Beats</div>';
                groupedResults.beats.forEach(item => {
                    html += createSearchResultItem(item, 'fa-music');
                });
            }
            
            // Display artists
            if (groupedResults.artists.length > 0) {
                html += '<div class="search-category">Artists</div>';
                groupedResults.artists.forEach(item => {
                    html += createSearchResultItem(item, 'fa-user');
                });
            }
            
            // Display genres
            if (groupedResults.genres.length > 0) {
                html += '<div class="search-category">Genres</div>';
                groupedResults.genres.forEach(item => {
                    html += createSearchResultItem(item, 'fa-tags');
                });
            }
            
            searchResults.innerHTML = html;
            
            // Add click handlers to results
            searchResults.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', function() {
                    const title = this.querySelector('h4').textContent;
                    const type = this.dataset.type;
                    
                    searchInput.value = title;
                    hideSearchResults();
                    
                    // Show action based on type
                    if (type === 'beat') {
                        showNotification(`Opening "${title}"...`, 'success');
                        setTimeout(() => {
                            document.querySelector('#buy').scrollIntoView({ behavior: 'smooth' });
                        }, 1000);
                    } else if (type === 'artist') {
                        showNotification(`Viewing ${title}'s profile...`, 'success');
                        setTimeout(() => {
                            document.querySelector('#team').scrollIntoView({ behavior: 'smooth' });
                        }, 1000);
                    } else if (type === 'genre') {
                        showNotification(`Browsing ${title} beats...`, 'success');
                        setTimeout(() => {
                            document.querySelector('#stream').scrollIntoView({ behavior: 'smooth' });
                        }, 1000);
                    }
                });
            });
        }
        
        showSearchResults();
    }
    
    function createSearchResultItem(item, iconClass) {
        return `
            <div class="search-result-item" data-type="${item.type}">
                <div class="search-result-icon">
                    <i class="fas ${iconClass}"></i>
                </div>
                <div class="search-result-info">
                    <h4>${item.title}</h4>
                    <p>${item.artist}${item.price ? ' • ' + item.price : ''}</p>
                </div>
            </div>
        `;
    }
    
    function showSearchResults() {
        searchResults.classList.add('show');
    }
    
    function hideSearchResults() {
        searchResults.classList.remove('show');
    }
}

// Back to Top Button Functionality
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        // Smooth scroll to top when clicked
        backToTopBtn.addEventListener('click', function() {
            // Add visual feedback
            this.style.transform = 'translateY(-2px) scale(0.95)';
            
            // Scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Reset button transform
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Optional: Show notification
            showNotification('Scrolled to top!', 'success');
        });
        
        // Add keyboard support (Enter and Space)
        backToTopBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Add focus styles for accessibility
        backToTopBtn.addEventListener('focus', function() {
            this.style.outline = '2px solid #00d4ff';
            this.style.outlineOffset = '2px';
        });
        
        backToTopBtn.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    }
}

// Header Background on Scroll and Active Navigation Link
window.addEventListener('scroll', function() {
    const header = document.querySelector('.professional-header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Header background change
    if (window.scrollY > 50) {
        header.style.background = 'linear-gradient(135deg, rgba(26, 26, 46, 0.95), rgba(22, 33, 62, 0.95))';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
    }
    
    // Active navigation link
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});