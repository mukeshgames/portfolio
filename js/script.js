// ==================== GLOBAL FUNCTIONS ====================
function slugify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}



// ==================== PORTFOLIO DATA ====================
const portfolioItems = [
    // ========== UNITY GAMES ==========
    { name: "Adventurous Hail", category: "unity", type: "game" },
    { name: "Air Jet Combat Fighter Strike", category: "unity", type: "game" },
    { name: "Ball To Ring", category: "unity", type: "game" },
    { name: "Bike Racing Stunts 3D", category: "unity", type: "game" },
    { name: "Bottle Shooting Game 3D", category: "unity", type: "game" },
    { name: "Car Racing Drifting", category: "unity", type: "game" },
    { name: "cory-adventure-unity", category: "unity", type: "game" },
    { name: "Dunk Ball To Basket", category: "unity", type: "game" },
    { name: "extreme-crazy-car-roof-jumping-stunts", category: "unity", type: "game" },
    { name: "final-archery", category: "unity", type: "game" },
    { name: "floating-water-car-stunt-game", category: "unity", type: "game" },
    { name: "ghost-kitten-runner", category: "unity", type: "game" },
    { name: "Impossible Car Stunts 3D", category: "unity", type: "game" },
    { name: "Math Challenge", category: "unity", type: "game" },
    { name: "Math Pieces 3D", category: "unity", type: "game" },
    { name: "Music Wave", category: "unity", type: "game" },
    { name: "Roll Balls Into A Hole 3D", category: "unity", type: "game" },
    { name: "Rolling Ball Catch Up", category: "unity", type: "game" },
    { name: "Rolling Balls 3D", category: "unity", type: "game" },
    { name: "SCRABBLE - The Classic Word Game", category: "unity", type: "game" },
    { name: "Soccer Game 3D", category: "unity", type: "game" },
    { name: "Space Frontier Rocket", category: "unity", type: "game" },
    { name: "Traffic Racer", category: "unity", type: "game" },
    { name: "Segway Rider", category: "unity", type: "game" },
    { name: "Hoverboard Rider 3D", category: "unity", type: "game" },
    { name: "Monster Truck Stunt", category: "unity", type: "game" },
    { name: "Bike Racing", category: "unity", type: "game" },
    { name: "Water Floating Car Stunt", category: "unity", type: "game" },
    { name: "Parkking Car Parking", category: "unity", type: "game" },
    { name: "Impossible Car Stunts", category: "unity", type: "game" },
    { name: "Motorcross Beach Stunt Racing", category: "unity", type: "game" },
    { name: "Super Commando", category: "unity", type: "game" },
    { name: "Jewel Deluxe", category: "unity", type: "game" },
    { name: "Word Connect Cross Word", category: "unity", type: "game" },
    { name: "Sleep Sounds Relax Melodies", category: "unity", type: "game" },
    { name: "Bubble Shooter", category: "unity", type: "game" },
    { name: "Life Sleep Sounds", category: "unity", type: "game" },
    { name: "Up Shoot", category: "unity", type: "game" },
    { name: "Meow Stretchy Puzzle", category: "unity", type: "game" },
    { name: "Tap Tempo", category: "unity", type: "game" },
    { name: "Cube Merge", category: "unity", type: "game" },
    { name: "QuizGenius Infinite Quizzes by AI", category: "unity", type: "game" },
    { name: "Shooting Star", category: "unity", type: "game" },
    { name: "Dunk the Hoops Hyper Casual Basketball", category: "unity", type: "game" },
    { name: "Coloring Ball", category: "unity", type: "game" },
    { name: "Sweet Boom Match 3", category: "unity", type: "game" },
    { name: "Cube Shift", category: "unity", type: "game" },
    { name: "Find the Jelly Face", category: "unity", type: "game" },
    { name: "Bird Down 2D", category: "unity", type: "game" },
    { name: "Shortcut Count", category: "unity", type: "game" },
    { name: "Hair Challenge 3D", category: "unity", type: "game" },
    { name: "Drift Escape 3D", category: "unity", type: "game" },
    { name: "Secret Path 3D", category: "unity", type: "game" },
    { name: "Shooter Agent 3D", category: "unity", type: "game" },
    { name: "Archery Ninja", category: "unity", type: "game" },
    { name: "Body Fit Race", category: "unity", type: "game" },
    { name: "Roller Magnet", category: "unity", type: "game" },
    { name: "Fashion Walk", category: "unity", type: "game" },
    { name: "Monster Fight", category: "unity", type: "game" },
    { name: "Traders Trading", category: "unity", type: "game" },
    { name: "Pot Fill", category: "unity", type: "game" },
    { name: "Logic Cross", category: "unity", type: "game" },
    { name: "Pop It", category: "unity", type: "game" },
    { name: "Pop Trail", category: "unity", type: "game" },
    { name: "Water Sorting", category: "unity", type: "game" },
    { name: "Line Join", category: "unity", type: "game" },
    { name: "Tap Em Fast", category: "unity", type: "game" },
    { name: "Save the Vampire", category: "unity", type: "game" },
    { name: "Carrom 2D", category: "unity", type: "game" },
    { name: "Color Flash", category: "unity", type: "game" },
    { name: "Straight Away", category: "unity", type: "game" },
    { name: "Sort Match 3D", category: "unity", type: "game" },
    { name: "Run for Your Life", category: "unity", type: "game" },
    { name: "Color Mix", category: "unity", type: "game" },
    { name: "Cleaner Run", category: "unity", type: "game" },
    { name: "Soaring Bird", category: "unity", type: "game" },
    { name: "Color Chaos Balloon", category: "unity", type: "game" },
    { name: "Dark Blade", category: "unity", type: "game" },
    { name: "Subway Surfer", category: "unity", type: "game" },
    { name: "Super Platformer 2D", category: "unity", type: "game" },
    { name: "POGAMON", category: "unity", type: "game" },
    { name: "Ramboat2D", category: "unity", type: "game" },
    { name: "Rummy", category: "unity", type: "game" },
    { name: "Tic Tac Toe Multiplayer", category: "unity", type: "game" },
    { name: "Bus Subway Endless Runner", category: "unity", type: "game" },
    { name: "Chess Multiplayer", category: "unity", type: "game" },
    { name: "Mobile Tools", category: "unity", type: "game" },
    { name: "Raft n Roll - Ramboat Clone", category: "unity", type: "game" },
    { name: "Road Crossing", category: "unity", type: "game" },
    { name: "Toy Car Simulator", category: "unity", type: "game" },
    { name: "4 In A Row", category: "unity", type: "game" },
    { name: "Alien Copters", category: "unity", type: "game" },
    { name: "BingBongCricket", category: "unity", type: "game" },
    { name: "ColorSwipe", category: "unity", type: "game" },
    { name: "ConnectFour", category: "unity", type: "game" },
    { name: "Racing On Bike 3D", category: "unity", type: "game" },
    { name: "RacingCarTurboSpeed", category: "unity", type: "game" },
    { name: "Space War", category: "unity", type: "game" },
    { name: "SuperJungleRun", category: "unity", type: "game" },
    { name: "WoodCutterGame android", category: "unity", type: "game" },

    // ========== BUILDBOX GAMES ==========
    { name: "Hop Drop", category: "buildbox", type: "game" },
    { name: "Bottle Jump", category: "buildbox", type: "game" },
    { name: "Math Buildbox", category: "buildbox", type: "game" },
    { name: "Tree Adventure", category: "buildbox", type: "game" },
    { name: "Hoop Shot", category: "buildbox", type: "game" },
    { name: "Scratch the Nose", category: "buildbox", type: "game" },
    { name: "Jiu-Jitsu Balloon", category: "buildbox", type: "game" },
    { name: "Tuna Colors", category: "buildbox", type: "game" },
    { name: "The Unknown Player", category: "buildbox", type: "game" },
    { name: "Ninja Katon", category: "buildbox", type: "game" },
    { name: "Redline", category: "buildbox", type: "game" },
    { name: "Bounce Up", category: "buildbox", type: "game" },

    // ========== CONSTRUCT 3 GAMES ==========
    { name: "Maantrikudu Platformer", category: "construct", type: "game" },
    { name: "Pixel Car", category: "construct", type: "game" },
    { name: "Fruity Ninja", category: "construct", type: "game" },
    { name: "Soft Color", category: "construct", type: "game" },
    { name: "Fruit Tic Tac Toe", category: "construct", type: "game" },
    { name: "Flappy Birds", category: "construct", type: "game" },
    { name: "Popping Balloons", category: "construct", type: "game" },
    { name: "Galaxy Tour Educational", category: "construct", type: "game" },
    { name: "Dots", category: "construct", type: "game" },
    { name: "Balloon Escape", category: "construct", type: "game" },

    // ========== HTML5 GAMES ==========
    { name: "Speed Racer", category: "html5", type: "game" },

    // ========== APPS ==========
    { name: "Flagsquiz", category: "apps", type: "app" },
    { name: "Musicplayer", category: "apps", type: "app" },
    { name: "icomania-one-pic-one-word", category: "apps", type: "app" },
    { name: "photo-editor", category: "apps", type: "app" },
    { name: "quiz-app-offline", category: "apps", type: "app" },
    { name: "wallpaper", category: "apps", type: "app" },
    { name: "story-saver-for-whatsapp", category: "apps", type: "app" },
    { name: "Android web view", category: "apps", type: "app" },
    { name: "IOS web view", category: "apps", type: "app" },
    { name: "bird-web", category: "apps", type: "app" },
    { name: "custom-camera", category: "apps", type: "app" },
    { name: "magic-video-editor", category: "apps", type: "app" },
    { name: "task-manager-pro", category: "apps", type: "app" },
    { name: "timely-alarm", category: "apps", type: "app" },
    { name: "defener", category: "apps", type: "app" },
    { name: "ego-vpn", category: "apps", type: "app" },
    { name: "emi-calculator-and-gst-calculator", category: "apps", type: "app" },
    { name: "the-quizbox", category: "apps", type: "app" },
    { name: "calculator-plus", category: "apps", type: "app" },
    { name: "filters-art-photo-editor", category: "apps", type: "app" },
    { name: "quick-messenger", category: "apps", type: "app" },
    { name: "universal-wallpaper", category: "apps", type: "app" },
    { name: "food-products-scanner", category: "apps", type: "app" },
    { name: "firebase-control-news", category: "apps", type: "app" },
    { name: "game-lock-app-lock", category: "apps", type: "app" },
    { name: "dynamic-quote", category: "apps", type: "app" },
    { name: "drink-water-daily-reminder", category: "apps", type: "app" },
    { name: "larking-short-video-creator", category: "apps", type: "app" },
    { name: "sleep-sound", category: "apps", type: "app" },
    { name: "unzip-files", category: "apps", type: "app" },
    { name: "file-manager", category: "apps", type: "app" },
    { name: "file-recovery", category: "apps", type: "app" },
    { name: "math-game", category: "apps", type: "app" },
    { name: "2-pics-1-word", category: "apps", type: "app" },
    { name: "find-the-difference-games", category: "apps", type: "app" },
    { name: "dictionary-english-to-hindi", category: "apps", type: "app" },
    { name: "sleep-timer", category: "apps", type: "app" },
    { name: "clubhouse-redefined", category: "apps", type: "app" },
    { name: "blue-light-filter-night-mode", category: "apps", type: "app" },
    { name: "music-editor", category: "apps", type: "app" },
    { name: "diy-emoji-maker", category: "apps", type: "app" },
    { name: "expense-budget-manager", category: "apps", type: "app" },
    { name: "icalculator", category: "apps", type: "app" },
    { name: "image-ai-creator", category: "apps", type: "app" },
    { name: "english-quiz-with-grammar", category: "apps", type: "app" },
    { name: "loops-photo-motion-live-wallpaper", category: "apps", type: "app" },
    { name: "neon-led-light-keyboard", category: "apps", type: "app" },
    { name: "ultra-charging-animation", category: "apps", type: "app" },
    { name: "neon-hearts-live-wallpaper", category: "apps", type: "app" },
    { name: "family-tree-photo-frames", category: "apps", type: "app" },
    { name: "rto-vehicle-information", category: "apps", type: "app" },
    { name: "whatsdeleted-message-recovery", category: "apps", type: "app" },
    { name: "invoice-generator-asp-net-mvc", category: "apps", type: "app" },
    { name: "step-counter-pedometer", category: "apps", type: "app" },
    { name: "voice-typing-all-languages", category: "apps", type: "app" },
    { name: "cibil-score-credit-score-generator", category: "apps", type: "app" },
    { name: "all-file-recovery-tool", category: "apps", type: "app" },
    { name: "tic-tac-toe", category: "apps", type: "app" },
    { name: "video-compressor", category: "apps", type: "app" },
    { name: "chat-gtp-chattyai", category: "apps", type: "app" },
    { name: "trubeat-music-player-and-video-player", category: "apps", type: "app" },
    { name: "who-use-my-wifi", category: "apps", type: "app" },
    { name: "electricity-bill-calculator", category: "apps", type: "app" },
    { name: "audio-switch-audio-test", category: "apps", type: "app" },
    { name: "notification-control-toggle", category: "apps", type: "app" },
    { name: "insta-story-maker", category: "apps", type: "app" },
    { name: "drop-shadow-for-instagram", category: "apps", type: "app" },
    { name: "label-maker", category: "apps", type: "app" },
    { name: "shapical-photo-editor-abstracta-edit-photos", category: "apps", type: "app" },
    { name: "time-warp-scan-face-scanner", category: "apps", type: "app" },
    { name: "time-left-countdown-widget", category: "apps", type: "app" },
    { name: "transparant-phone", category: "apps", type: "app" },
    { name: "back-button-gesture", category: "apps", type: "app" },
    { name: "birthday-invitation-card-maker", category: "apps", type: "app" },
    { name: "secret-codes-and-unlock-device", category: "apps", type: "app" },
    { name: "dp-maker", category: "apps", type: "app" },
    { name: "quick-password-generator", category: "apps", type: "app" },
    { name: "wedding-invitation-card-maker", category: "apps", type: "app" },
    { name: "costy-simple-money-tracker", category: "apps", type: "app" },
    { name: "night-camera-mode", category: "apps", type: "app" },
    { name: "notification-quick-tool-access", category: "apps", type: "app" },
    { name: "world-clock", category: "apps", type: "app" },
    { name: "phone-screen-touch-tester", category: "apps", type: "app" },
    { name: "password-manager", category: "apps", type: "app" },
    { name: "android-educational-storyguide-book", category: "apps", type: "app" },
    { name: "timelock-screen", category: "apps", type: "app" },
    { name: "gallery-full- with-multi-features", category: "apps", type: "app" },
    { name: "various-screens-violet-public-transport", category: "apps", type: "app" },

    // ========== WEBSITES ==========
    { name: "Planruss", category: "websites", type: "website", url: "https://www.planruss.com/" },
    { name: "Ornate Wall", category: "websites", type: "website", url: "https://www.ornatewall.com/" },
    // Add more websites here...
];

// ==================== RENDER PORTFOLIO ====================
function renderPortfolio(filter = 'all') {
    const container = document.getElementById('portfolioContainer');
    if (!container) return;
    container.innerHTML = '';

    const filtered = filter === 'all' 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-emoji-frown" style="font-size:3rem;"></i>
                <p class="mt-3 text-muted">No projects found in this category.</p>
            </div>`;
        return;
    }

    filtered.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-lg-3';
        col.setAttribute('data-aos', 'fade-up');

        const slug = slugify(item.name);
        let imgSrc = '';
        let clickHandler = '';

        if (item.type === 'game') {
            imgSrc = `images/games/${slug}.jpg`;
            clickHandler = `playGame('${slug}', '${item.name.replace(/'/g, "\\'")}')`;
        } else if (item.type === 'app') {
            imgSrc = `images/apps/${slug}.jpg`;
            // Apps currently no action; you can add a link later
        } else if (item.type === 'website') {
            imgSrc = `images/websites/${slug}.jpg`;
            clickHandler = `window.open('${item.url}', '_blank')`;
        }

        const card = document.createElement('div');
        card.className = 'portfolio-card';
        if (clickHandler) {
            card.setAttribute('onclick', clickHandler);
            card.style.cursor = 'pointer';
        }

        card.innerHTML = `
            <img src="${imgSrc}" alt="${item.name}" 
                 onerror="this.src='https://placehold.co/400x300/111/fff?text=${encodeURIComponent(item.name)}'">
            <div class="card-info">
                <h5>${item.name}</h5>
                <span class="badge">${item.category.toUpperCase()}</span>
            </div>
        `;
        col.appendChild(card);
        container.appendChild(col);
    });
}

// ==================== PLAY GAME (NEW TAB + AUTO FULLSCREEN) ====================
function playGame(slug, name) {
    // Simply open the game's index page in a new tab
    const gameUrl = `/games/${slug}`;
    window.open(gameUrl, '_blank');
}
// ==================== HANDLE ORIENTATION ====================
function handleOrientationChange() {
    if (window.innerHeight > window.innerWidth) {
        // Portrait – show rotate message overlay
        showRotateOverlay();
    } else {
        // Landscape – hide overlay
        hideRotateOverlay();
    }
}

function showRotateOverlay() {
    // Create a simple overlay if it doesn't exist
    if (!document.getElementById('rotateOverlay')) {
        const overlay = document.createElement('div');
        overlay.id = 'rotateOverlay';
        overlay.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.9); z-index: 10000;
            display: flex; align-items: center; justify-content: center;
            flex-direction: column; color: white; font-family: sans-serif;
        `;
        overlay.innerHTML = `
            <div style="font-size: 4rem;">📱</div>
            <h2 style="margin: 20px 0;">Please rotate your device</h2>
            <p>This game is best played in landscape mode</p>
        `;
        document.body.appendChild(overlay);
    }
}

function hideRotateOverlay() {
    const overlay = document.getElementById('rotateOverlay');
    if (overlay) overlay.remove();
}


// Modify your existing modal close handler to call closeGame()
document.addEventListener('DOMContentLoaded', () => {
    const gameModal = document.getElementById('gameModal');
    if (gameModal) {
        gameModal.addEventListener('hidden.bs.modal', closeGame);
    }
    // ... rest of your initialisation
});
// ==================== QUOTE FORM HANDLER ====================
function setupQuoteForm() {
    const quoteForm = document.getElementById('quoteForm');
    if (!quoteForm) return;

    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('quoteName').value.trim();
        const email = document.getElementById('quoteEmail').value.trim();
        const service = document.getElementById('quoteService').value;
        const details = document.getElementById('quoteDetails').value.trim();

        if (!name || !email || !details) {
            alert('Please fill in all required fields.');
            return;
        }

        console.log('Quote Request:', { name, email, service, details });

        // Hide form & show success
        quoteForm.classList.add('d-none');
        document.getElementById('quoteSuccess').classList.remove('d-none');

        // Reset on modal close
        const quoteModal = document.getElementById('quoteModal');
        if (quoteModal) {
            quoteModal.addEventListener('hidden.bs.modal', function resetForm() {
                quoteForm.classList.remove('d-none');
                document.getElementById('quoteSuccess').classList.add('d-none');
                quoteForm.reset();
                quoteModal.removeEventListener('hidden.bs.modal', resetForm);
            });
        }
    });
}

// ==================== INITIALIZE EVERYTHING ====================
document.addEventListener('DOMContentLoaded', () => {
    // Render default portfolio
    renderPortfolio('all');

    // Initialize AOS
    AOS.init({ duration: 800, once: true });

    // Filter buttons (Bootstrap tabs)
    const filterButtons = document.querySelectorAll('#portfolioTabs .nav-link');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderPortfolio(this.dataset.filter);
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
    });
    // Reset game modal on close
    const gameModal = document.getElementById('gameModal');
    if (gameModal) {
        gameModal.addEventListener('hidden.bs.modal', () => {
            const iframe = document.getElementById('gameIframe');
            const loading = document.getElementById('gameLoading');
            
            // Clear iframe
            if (iframe) {
                iframe.src = '';
                iframe.style.display = 'none';
                clearTimeout(parseInt(iframe.dataset.autoHideTimeout));
            }
            
            // Reset loading
            if (loading) {
                loading.style.display = 'flex';
                loading.style.visibility = 'visible';
                loading.style.opacity = '1';
                loading.style.pointerEvents = 'auto';
            }
        });
        
        // Also hide loading when modal is shown (belt and suspenders)
        gameModal.addEventListener('shown.bs.modal', () => {
            const iframe = document.getElementById('gameIframe');
            if (iframe && iframe.src && iframe.src !== '') {
                // If iframe already has source, check if it loaded
                setTimeout(() => {
                    try {
                        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                        if (iframeDoc && iframeDoc.readyState === 'complete') {
                            hideGameLoading();
                        }
                    } catch (e) {
                        // Cross-origin, ignore
                    }
                }, 3000);
            }
        });
    }
});
    // ==================== QUOTE FORM HANDLER (Formspree) ====================
function setupQuoteForm() {
    const quoteForm = document.getElementById('quoteForm');
    if (!quoteForm) return;

    quoteForm.addEventListener('submit', function(e) {
        // Don't prevent default - let Formspree handle it naturally
        
        // Show loading state
        const submitBtn = quoteForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
            submitBtn.disabled = true;
        }
        
        // Store form data for reference (optional)
        const formData = new FormData(quoteForm);
        console.log('Quote Request Sent:', {
            name: formData.get('name'),
            email: formData.get('email'),
            service: formData.get('service'),
            message: formData.get('message')
        });
        
        // Form will submit naturally to Formspree
        // After submission, the page will redirect to _next URL
        // We'll handle the success state on page load
    });
}

// Check if form was successfully submitted (on page load)
function checkFormSubmission() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('submitted') === 'true') {
        // Show a toast or notification
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; bottom: 30px; right: 30px; z-index: 9999;
            background: var(--primary); color: #fff; padding: 16px 24px;
            border-radius: 12px; box-shadow: var(--shadow-lg);
            animation: slideIn 0.5s ease;
            font-weight: 600;
        `;
        toast.innerHTML = '<i class="bi bi-check-circle me-2"></i>Quote request sent successfully!';
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 5000);
        
        // Clean URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}
