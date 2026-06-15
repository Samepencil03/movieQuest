/* -------------------------------------------------------------
   MovieQuest Application Script
   Handles App State, API Integrations, Filtering, and Modals
------------------------------------------------------------- */

// ==========================================
// 1. Curated Local Database (Immediate Value)
// ==========================================
const LOCAL_DATABASE = [
    {
        id: "local-inception",
        name: "Inception",
        type: "movie",
        genres: ["Sci-Fi", "Action", "Thriller"],
        rating: 8.8,
        year: 2010,
        runtime: 148,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
        summary: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.",
        status: "Released",
        premiered: "2010-07-16",
        network: "Warner Bros. Pictures",
        cast: [
            { name: "Leonardo DiCaprio", character: "Dom Cobb", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
            { name: "Joseph Gordon-Levitt", character: "Arthur", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Elliot Page", character: "Ariadne", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-breaking-bad",
        name: "Breaking Bad",
        type: "show",
        genres: ["Drama", "Crime", "Thriller"],
        rating: 9.5,
        year: 2008,
        runtime: 49,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/ztkgnFjNqF19sXk2p346q2f8n2.jpg",
        summary: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family's future.",
        status: "Ended",
        premiered: "2008-01-20",
        network: "AMC",
        cast: [
            { name: "Bryan Cranston", character: "Walter White", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" },
            { name: "Aaron Paul", character: "Jesse Pinkman", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop" },
            { name: "Anna Gunn", character: "Skyler White", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-interstellar",
        name: "Interstellar",
        type: "movie",
        genres: ["Sci-Fi", "Drama", "Adventure"],
        rating: 8.7,
        year: 2014,
        runtime: 169,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        summary: "When Earth becomes uninhabitable, a team of explorers undertakes the most important mission in human history: traveling beyond this galaxy to discover whether mankind has a future among the stars.",
        status: "Released",
        premiered: "2014-11-07",
        network: "Paramount Pictures",
        cast: [
            { name: "Matthew McConaughey", character: "Cooper", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Anne Hathaway", character: "Brand", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" },
            { name: "Jessica Chastain", character: "Murph", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-dark-knight",
        name: "The Dark Knight",
        type: "movie",
        genres: ["Action", "Crime", "Drama"],
        rating: 9.0,
        year: 2008,
        runtime: 152,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        summary: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        status: "Released",
        premiered: "2008-07-18",
        network: "Warner Bros. Pictures",
        cast: [
            { name: "Christian Bale", character: "Bruce Wayne / Batman", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
            { name: "Heath Ledger", character: "Joker", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Gary Oldman", character: "Jim Gordon", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-game-of-thrones",
        name: "Game of Thrones",
        type: "show",
        genres: ["Fantasy", "Drama", "Action"],
        rating: 9.2,
        year: 2011,
        runtime: 57,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg",
        summary: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for thousands of years.",
        status: "Ended",
        premiered: "2011-04-17",
        network: "HBO",
        cast: [
            { name: "Kit Harington", character: "Jon Snow", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
            { name: "Emilia Clarke", character: "Daenerys Targaryen", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" },
            { name: "Peter Dinklage", character: "Tyrion Lannister", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-stranger-things",
        name: "Stranger Things",
        type: "show",
        genres: ["Sci-Fi", "Drama", "Mystery"],
        rating: 8.7,
        year: 2016,
        runtime: 51,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        summary: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
        status: "Running",
        premiered: "2016-07-15",
        network: "Netflix",
        cast: [
            { name: "Millie Bobby Brown", character: "Eleven", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" },
            { name: "Finn Wolfhard", character: "Mike Wheeler", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop" },
            { name: "Winona Ryder", character: "Joyce Byers", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-dune-two",
        name: "Dune: Part Two",
        type: "movie",
        genres: ["Sci-Fi", "Adventure", "Action"],
        rating: 8.9,
        year: 2024,
        runtime: 166,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkA4C4L13O1JcW0h6Lw8J2.jpg",
        summary: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.",
        status: "Released",
        premiered: "2024-03-01",
        network: "Legendary Pictures",
        cast: [
            { name: "Timothée Chalamet", character: "Paul Atreides", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
            { name: "Zendaya", character: "Chani", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" },
            { name: "Rebecca Ferguson", character: "Lady Jessica Atreides", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-blade-runner-2049",
        name: "Blade Runner 2049",
        type: "movie",
        genres: ["Sci-Fi", "Mystery", "Thriller"],
        rating: 8.4,
        year: 2017,
        runtime: 164,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/gajva2L0RLPYpWdYLaOeyxU5VbT.jpg",
        summary: "A new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for thirty years.",
        status: "Released",
        premiered: "2017-10-06",
        network: "Sony Pictures Entertainment",
        cast: [
            { name: "Ryan Gosling", character: "Officer K", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Harrison Ford", character: "Rick Deckard", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" },
            { name: "Ana de Armas", character: "Joi", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-arcane",
        name: "Arcane",
        type: "show",
        genres: ["Fantasy", "Action", "Drama"],
        rating: 9.0,
        year: 2021,
        runtime: 40,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg",
        summary: "Set in the utopian region of Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic League of Legends champions-and the power that will tear them apart.",
        status: "Running",
        premiered: "2021-11-06",
        network: "Netflix",
        cast: [
            { name: "Hailee Steinfeld", character: "Vi (voice)", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" },
            { name: "Ella Purnell", character: "Jinx (voice)", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop" },
            { name: "Kevin Alejandro", character: "Jayce Talis (voice)", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-parasite",
        name: "Parasite",
        type: "movie",
        genres: ["Thriller", "Drama", "Comedy"],
        rating: 8.5,
        year: 2019,
        runtime: 132,
        language: "Korean",
        image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        summary: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        status: "Released",
        premiered: "2019-05-30",
        network: "CJ Entertainment",
        cast: [
            { name: "Song Kang-ho", character: "Ki-taek", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
            { name: "Lee Sun-kyun", character: "Mr. Park", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Cho Yeo-jeong", character: "Mrs. Park", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-spiderman-verse",
        name: "Spider-Man: Into the Spider-Verse",
        type: "movie",
        genres: ["Action", "Sci-Fi", "Comedy"],
        rating: 8.4,
        year: 2018,
        runtime: 117,
        language: "English",
        image: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
        summary: "Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.",
        status: "Released",
        premiered: "2018-12-14",
        network: "Sony Pictures Releasing",
        cast: [
            { name: "Shameik Moore", character: "Miles Morales (voice)", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop" },
            { name: "Jake Johnson", character: "Peter B. Parker (voice)", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Hailee Steinfeld", character: "Gwen Stacy (voice)", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" }
        ]
    },
    {
        id: "local-cyberpunk-edgerunners",
        name: "Cyberpunk: Edgerunners",
        type: "show",
        genres: ["Sci-Fi", "Action", "Thriller"],
        rating: 8.3,
        year: 2022,
        runtime: 24,
        language: "Japanese",
        image: "https://static.tvmaze.com/uploads/images/medium_portrait/422/1055740.jpg",
        summary: "A street kid trying to survive in a technology and body modification-obsessed city of the future. Having everything to lose, he chooses to stay alive by becoming an edgerunner-a mercenary outlaw also known as a cyberpunk.",
        status: "Ended",
        premiered: "2022-09-13",
        network: "Netflix",
        cast: [
            { name: "KENN", character: "David Martinez (voice)", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
            { name: "Aoi Yuuki", character: "Lucy (voice)", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop" },
            { name: "Hiroki Touchi", character: "Maine (voice)", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" }
        ]
    }
];

// ==========================================
// 2. Global State Variable Declarations
// ==========================================
let state = {
    activeTab: "explore",      // "explore" | "watchlist"
    currentResults: [],        // Raw results fetched
    filteredResults: [],       // Results after applying filters
    selectedGenres: new Set(), // Set of selected genres
    mediaTypeFilter: "all",    // "all" | "movie" | "show"
    sortBy: "popularity",      // "popularity" | "rating" | "newest" | "oldest" | "alphabetical"
    watchlist: [],             // Saved movie objects
    apiConfig: {
        mode: "tvmaze",        // "tvmaze" | "tmdb" | "omdb"
        tmdbKey: "",
        omdbKey: ""
    },
    activeAccent: "cyberpunk"  // Theme accent color
};

// ==========================================
// 3. Cache Keys and Storage
// ==========================================
const WATCHLIST_STORAGE_KEY = "mq_watchlist";
const CONFIG_STORAGE_KEY = "mq_config";

// ==========================================
// 4. Initial DOM Elements
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initApp();
    setupEventListeners();
});

// Cache DOM selectors
const elements = {
    // Navigation
    btnExplore: document.getElementById("btnExplore"),
    btnWatchlist: document.getElementById("btnWatchlist"),
    watchlistCount: document.getElementById("watchlistCount"),
    btnSettings: document.getElementById("btnSettings"),
    navLogo: document.getElementById("navLogo"),
    
    // Screens
    viewExplore: document.getElementById("viewExplore"),
    viewWatchlist: document.getElementById("viewWatchlist"),
    
    // Search
    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    suggestionsBox: document.getElementById("suggestionsBox"),
    btnSurpriseMe: document.getElementById("btnSurpriseMe"),
    currentSourceBadge: document.getElementById("currentSourceBadge"),
    searchResultsCount: document.getElementById("searchResultsCount"),
    
    // Filters
    genresContainer: document.getElementById("genresContainer"),
    sortBySelect: document.getElementById("sortBySelect"),
    
    // Grid Containers
    movieGrid: document.getElementById("movieGrid"),
    watchlistGrid: document.getElementById("watchlistGrid"),
    watchlistCountDetail: document.getElementById("watchlistCountDetail"),
    
    // Movie details modal
    detailsModal: document.getElementById("detailsModal"),
    closeDetailsModalBtn: document.getElementById("closeDetailsModalBtn"),
    modalPoster: document.getElementById("modalPoster"),
    modalBanner: document.getElementById("modalBanner"),
    modalTitle: document.getElementById("modalTitle"),
    modalRating: document.getElementById("modalRating"),
    modalYear: document.getElementById("modalYear"),
    modalRuntime: document.getElementById("modalRuntime"),
    modalLanguage: document.getElementById("modalLanguage"),
    modalTypeBadge: document.getElementById("modalTypeBadge"),
    modalGenres: document.getElementById("modalGenres"),
    modalOverview: document.getElementById("modalOverview"),
    modalStatus: document.getElementById("modalStatus"),
    modalPremiered: document.getElementById("modalPremiered"),
    modalNetwork: document.getElementById("modalNetwork"),
    modalCastGrid: document.getElementById("modalCastGrid"),
    modalCastSection: document.getElementById("modalCastSection"),
    btnModalWatchlist: document.getElementById("btnModalWatchlist"),
    btnModalWatchlistText: document.getElementById("btnModalWatchlistText"),
    btnModalShare: document.getElementById("btnModalShare"),
    
    // Settings modal
    settingsModal: document.getElementById("settingsModal"),
    closeSettingsModalBtn: document.getElementById("closeSettingsModalBtn"),
    tmdbKeyWrapper: document.getElementById("tmdbKeyWrapper"),
    omdbKeyWrapper: document.getElementById("omdbKeyWrapper"),
    tmdbApiKey: document.getElementById("tmdbApiKey"),
    omdbApiKey: document.getElementById("omdbApiKey"),
    btnTestTmdb: document.getElementById("btnTestTmdb"),
    btnTestOmdb: document.getElementById("btnTestOmdb"),
    apiStatusBanner: document.getElementById("apiStatusBanner"),
    btnClearAllData: document.getElementById("btnClearAllData"),
    
    // General Containers
    toastContainer: document.getElementById("toastContainer")
};

// ==========================================
// 5. Initialize the Application
// ==========================================
function initApp() {
    // 1. Load Watchlist
    const savedWatchlist = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (savedWatchlist) {
        state.watchlist = JSON.parse(savedWatchlist);
    }
    updateWatchlistBadge();

    // 2. Load API & Accent Preferences
    const savedConfig = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (savedConfig) {
        state.apiConfig = JSON.parse(savedConfig);
        
        // Sync radio selects
        const radio = document.querySelector(`input[name="apiMode"][value="${state.apiConfig.mode}"]`);
        if (radio) radio.checked = true;
        
        // Populate inputs
        elements.tmdbApiKey.value = state.apiConfig.tmdbKey || "";
        elements.omdbApiKey.value = state.apiConfig.omdbKey || "";
    }
    
    // Sync active inputs view
    toggleAPIKeyInputViews();

    // 3. Load Accent
    const savedAccent = localStorage.getItem("mq_accent") || "cyberpunk";
    setAccent(savedAccent);

    // 4. Set Initial Results to Local Database
    state.currentResults = [...LOCAL_DATABASE];
    updateSourceBadge();
    
    // Render initial layout
    renderGenreChips();
    filterAndSortResults();
}

// ==========================================
// 6. Setup Event Listeners
// ==========================================
function setupEventListeners() {
    // Navigation Tabs
    elements.btnExplore.addEventListener("click", () => switchTab("explore"));
    elements.btnWatchlist.addEventListener("click", () => switchTab("watchlist"));
    elements.navLogo.addEventListener("click", () => {
        elements.searchInput.value = "";
        elements.searchClearBtn.classList.add("hidden");
        state.currentResults = [...LOCAL_DATABASE];
        filterAndSortResults();
        switchTab("explore");
    });

    // Settings Modal Toggles
    elements.btnSettings.addEventListener("click", () => openModal(elements.settingsModal));
    elements.closeSettingsModalBtn.addEventListener("click", () => closeModal(elements.settingsModal));
    elements.settingsModal.addEventListener("click", (e) => {
        if (e.target === elements.settingsModal) closeModal(elements.settingsModal);
    });

    // Details Modal Toggles
    elements.closeDetailsModalBtn.addEventListener("click", () => closeModal(elements.detailsModal));
    elements.detailsModal.addEventListener("click", (e) => {
        if (e.target === elements.detailsModal) closeModal(elements.detailsModal);
    });

    // Search Input Logic (with Debounce)
    let searchDebounceTimer;
    elements.searchInput.addEventListener("input", (e) => {
        const query = e.target.value.trim();
        
        if (query.length > 0) {
            elements.searchClearBtn.classList.remove("hidden");
        } else {
            elements.searchClearBtn.classList.add("hidden");
            elements.suggestionsBox.classList.add("hidden");
        }
        
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
            handleSearch(query);
        }, 400);
    });

    // Auto-suggest navigation hide
    document.addEventListener("click", (e) => {
        if (!elements.searchInput.contains(e.target) && !elements.suggestionsBox.contains(e.target)) {
            elements.suggestionsBox.classList.add("hidden");
        }
    });

    elements.searchClearBtn.addEventListener("click", () => {
        elements.searchInput.value = "";
        elements.searchClearBtn.classList.add("hidden");
        elements.suggestionsBox.classList.add("hidden");
        state.currentResults = [...LOCAL_DATABASE];
        filterAndSortResults();
    });

    // Surprise Me
    elements.btnSurpriseMe.addEventListener("click", handleSurpriseMe);

    // Filter - Segmented Control (Media Type)
    document.querySelectorAll(".segmented-control .segment").forEach(button => {
        button.addEventListener("click", (e) => {
            document.querySelectorAll(".segmented-control .segment").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            state.mediaTypeFilter = e.target.dataset.type;
            filterAndSortResults();
        });
    });

    // Filter - Sort Selection Change
    elements.sortBySelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        filterAndSortResults();
    });

    // Settings Accent Selector
    document.querySelectorAll(".accent-option").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const btnTarget = e.target.closest(".accent-option");
            document.querySelectorAll(".accent-option").forEach(b => b.classList.remove("active"));
            btnTarget.classList.add("active");
            setAccent(btnTarget.dataset.accent);
        });
    });

    // Settings API Mode Selector Change
    document.querySelectorAll('input[name="apiMode"]').forEach(radio => {
        radio.addEventListener("change", (e) => {
            state.apiConfig.mode = e.target.value;
            saveConfig();
            toggleAPIKeyInputViews();
            updateSourceBadge();
            
            // Re-trigger search on mode change if query exists
            const query = elements.searchInput.value.trim();
            handleSearch(query);
        });
    });

    // Key Save Hooks
    elements.btnTestTmdb.addEventListener("click", () => testAndSaveKey("tmdb"));
    elements.btnTestOmdb.addEventListener("click", () => testAndSaveKey("omdb"));

    // Reset Data Hook
    elements.btnClearAllData.addEventListener("click", () => {
        if (confirm("Are you sure you want to clear your watchlist and custom settings?")) {
            localStorage.clear();
            state.watchlist = [];
            state.apiConfig = { mode: "tvmaze", tmdbKey: "", omdbKey: "" };
            elements.tmdbApiKey.value = "";
            elements.omdbApiKey.value = "";
            initApp();
            closeModal(elements.settingsModal);
            showToast("Application cache reset successfully", "info");
        }
    });

    // Share Button Inside Details Modal
    elements.btnModalShare.addEventListener("click", () => {
        const title = elements.modalTitle.textContent;
        const currentUrl = window.location.href;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(`Check out this title on MovieQuest: "${title}"!`)
                .then(() => showToast(`Copied details to clipboard!`, "success"))
                .catch(() => showToast("Failed to copy link", "info"));
        } else {
            showToast(`Shared: ${title}`, "success");
        }
    });
}

// ==========================================
// 7. Render & UI Component Functions
// ==========================================

// Switch views between Explore & Watchlist
function switchTab(tabName) {
    state.activeTab = tabName;
    
    if (tabName === "explore") {
        elements.btnExplore.classList.add("active");
        elements.btnWatchlist.classList.remove("active");
        elements.viewExplore.classList.add("active");
        elements.viewWatchlist.classList.remove("active");
        filterAndSortResults(); // Refilter
    } else {
        elements.btnExplore.classList.remove("active");
        elements.btnWatchlist.classList.add("active");
        elements.viewExplore.classList.remove("active");
        elements.viewWatchlist.classList.add("active");
        renderWatchlist();
    }
}

// Accent changer
function setAccent(accent) {
    state.activeAccent = accent;
    document.documentElement.setAttribute("data-accent", accent);
    localStorage.setItem("mq_accent", accent);
    
    // Update active button classes in panel
    document.querySelectorAll(".accent-option").forEach(btn => {
        if (btn.dataset.accent === accent) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

// Toggle display configurations for API keys based on selection
function toggleAPIKeyInputViews() {
    const mode = state.apiConfig.mode;
    
    if (mode === "tvmaze") {
        elements.tmdbKeyWrapper.classList.add("hidden");
        elements.omdbKeyWrapper.classList.add("hidden");
    } else if (mode === "tmdb") {
        elements.tmdbKeyWrapper.classList.remove("hidden");
        elements.omdbKeyWrapper.classList.add("hidden");
    } else if (mode === "omdb") {
        elements.tmdbKeyWrapper.classList.add("hidden");
        elements.omdbKeyWrapper.classList.remove("hidden");
    }
}

// Update badges indicating where the movie list originates
function updateSourceBadge() {
    let modeText = "TVmaze API";
    if (state.apiConfig.mode === "tmdb") {
        modeText = state.apiConfig.tmdbKey ? "TMDb Live API" : "TMDb API (No Key)";
    } else if (state.apiConfig.mode === "omdb") {
        modeText = state.apiConfig.omdbKey ? "OMDb Live API" : "OMDb API (No Key)";
    } else if (!elements.searchInput.value.trim()) {
        modeText = "Local Curated Database";
    }
    elements.currentSourceBadge.textContent = modeText;
}

// Update Watchlist item count badges
function updateWatchlistBadge() {
    const count = state.watchlist.length;
    elements.watchlistCount.textContent = count;
    elements.watchlistCountDetail.textContent = count;
}

// Render genre tags at the filter panel dynamically based on loaded search results
function renderGenreChips() {
    // 1. Get all unique genres from currently loaded items
    const genres = new Set();
    state.currentResults.forEach(item => {
        if (item.genres && Array.isArray(item.genres)) {
            item.genres.forEach(g => {
                if (g) genres.add(g);
            });
        }
    });

    elements.genresContainer.innerHTML = "";
    
    if (genres.size === 0) {
        elements.genresContainer.innerHTML = `<span style="font-size:12px; color:var(--text-muted);">No genres available</span>`;
        return;
    }

    // Sort genres alphabetically
    const sortedGenres = Array.from(genres).sort();
    
    sortedGenres.forEach(genre => {
        const chip = document.createElement("button");
        chip.className = "genre-chip";
        if (state.selectedGenres.has(genre)) {
            chip.classList.add("active");
        }
        chip.textContent = genre;
        
        chip.addEventListener("click", () => {
            if (state.selectedGenres.has(genre)) {
                state.selectedGenres.delete(genre);
                chip.classList.remove("active");
            } else {
                state.selectedGenres.add(genre);
                chip.classList.add("active");
            }
            filterAndSortResults();
        });
        
        elements.genresContainer.appendChild(chip);
    });
}

// ==========================================
// 8. Filtering & Sorting Mechanics
// ==========================================
function filterAndSortResults() {
    let results = [...state.currentResults];

    // A. Filter by Media Type (Movie vs Show)
    if (state.mediaTypeFilter !== "all") {
        results = results.filter(item => item.type === state.mediaTypeFilter);
    }

    // B. Filter by Genre Chips
    if (state.selectedGenres.size > 0) {
        results = results.filter(item => {
            if (!item.genres || !Array.isArray(item.genres)) return false;
            // Item must match ALL selected genres
            return Array.from(state.selectedGenres).every(genre => item.genres.includes(genre));
        });
    }

    // C. Sort Results
    if (state.sortBy === "rating") {
        results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (state.sortBy === "newest") {
        results.sort((a, b) => (b.year || 0) - (a.year || 0));
    } else if (state.sortBy === "oldest") {
        results.sort((a, b) => (a.year || 0) - (b.year || 0));
    } else if (state.sortBy === "alphabetical") {
        results.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        // "popularity" - default score sorting or higher rating
        results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    state.filteredResults = results;
    
    // Render
    renderMovieGrid(elements.movieGrid, state.filteredResults);
    
    // Update result counts
    if (elements.searchInput.value.trim().length > 0) {
        elements.searchResultsCount.classList.remove("hidden");
        elements.searchResultsCount.textContent = `Found ${results.length} result${results.length === 1 ? '' : 's'}`;
    } else {
        elements.searchResultsCount.classList.add("hidden");
    }
}

// Render the grid of movie cards
function renderMovieGrid(gridElement, itemsList) {
    gridElement.innerHTML = "";

    if (itemsList.length === 0) {
        gridElement.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
                <h3>No titles match your filters</h3>
                <p>Try clearing some filters, selecting another genre, or modifying your search query.</p>
            </div>
        `;
        return;
    }

    itemsList.forEach(item => {
        const isBookmarked = state.watchlist.some(w => w.id === item.id);
        const card = document.createElement("div");
        card.className = "movie-card";
        
        const ratingStr = item.rating && item.rating > 0 ? item.rating.toFixed(1) : "N/A";
        const typeLabel = item.type === "movie" ? "Movie" : "TV Show";
        
        let posterHtml = '';
        if (item.image) {
            posterHtml = `<img src="${item.image}" alt="${item.name} Poster" class="card-poster" loading="lazy">`;
        } else {
            posterHtml = `
                <div class="no-poster-placeholder">
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                        <line x1="7" y1="2" x2="7" y2="22"></line>
                        <line x1="17" y1="2" x2="17" y2="22"></line>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                    </svg>
                    <span>No Poster Available</span>
                </div>
            `;
        }

        card.innerHTML = `
            <div class="card-poster-wrapper">
                <div class="media-type-badge">${typeLabel}</div>
                <div class="rating-badge">
                    <svg class="star-icon" viewBox="0 0 24 24" width="12" height="12">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span>${ratingStr}</span>
                </div>
                ${posterHtml}
                <div class="card-overlay">
                    <div class="card-overlay-actions">
                        <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); openMovieDetails('${item.id}')">Details</button>
                        <button class="card-btn-bookmark ${isBookmarked ? 'active' : ''}" 
                                onclick="event.stopPropagation(); toggleWatchlist('${item.id}')" 
                                title="${isBookmarked ? 'Remove from Watchlist' : 'Add to Watchlist'}">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div class="card-info">
                <h3 class="card-title">${item.name}</h3>
                <div class="card-meta">
                    <span>${item.year || 'N/A'}</span>
                    <span class="card-meta-genres">${item.genres ? item.genres.slice(0,2).join(', ') : ''}</span>
                </div>
            </div>
        `;
        
        // Modal trigger when clicking card body
        card.addEventListener("click", () => openMovieDetails(item.id));
        
        gridElement.appendChild(card);
    });
}

// Render Watchlist Grid Page
function renderWatchlist() {
    elements.watchlistGrid.innerHTML = "";
    
    if (state.watchlist.length === 0) {
        elements.watchlistGrid.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
                <h3>Your watchlist is empty</h3>
                <p>Browse films in the explore tab and click the bookmark icon to save titles for later!</p>
                <button class="btn btn-primary" style="margin-top:16px;" onclick="switchTab('explore')">Go to Explore</button>
            </div>
        `;
        return;
    }
    
    renderMovieGrid(elements.watchlistGrid, state.watchlist);
}

// Render loading skeletons
function renderSkeletons() {
    elements.movieGrid.innerHTML = "";
    for (let i = 0; i < 8; i++) {
        const skeleton = document.createElement("div");
        skeleton.className = "skeleton-card";
        skeleton.innerHTML = `
            <div class="skeleton-poster"></div>
            <div class="skeleton-text-1"></div>
            <div class="skeleton-text-2"></div>
        `;
        elements.movieGrid.appendChild(skeleton);
    }
}

// ==========================================
// 9. API Integrations (TVmaze, TMDb, OMDb)
// ==========================================
async function handleSearch(query) {
    if (!query) {
        state.currentResults = [...LOCAL_DATABASE];
        renderGenreChips();
        filterAndSortResults();
        return;
    }

    // 1. Check suggestions autocomplete lists
    renderSuggestionsBox(query);

    renderSkeletons();
    
    try {
        let results = [];
        
        if (state.apiConfig.mode === "tvmaze") {
            results = await fetchFromTVmaze(query);
        } else if (state.apiConfig.mode === "tmdb" && state.apiConfig.tmdbKey) {
            results = await fetchFromTMDb(query);
        } else if (state.apiConfig.mode === "omdb" && state.apiConfig.omdbKey) {
            results = await fetchFromOMDb(query);
        } else {
            // Key not config fallback to TVmaze
            results = await fetchFromTVmaze(query);
        }

        // Apply results
        state.currentResults = results;
        updateSourceBadge();
        renderGenreChips();
        filterAndSortResults();
        
    } catch (error) {
        console.error("API error during search: ", error);
        showToast("Error fetching from API. Showing local cache.", "info");
        // Fallback search locally in database
        const localMatches = LOCAL_DATABASE.filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase()) || 
            item.genres.some(g => g.toLowerCase().includes(query.toLowerCase()))
        );
        state.currentResults = localMatches;
        filterAndSortResults();
    }
}

// Auto suggest list
function renderSuggestionsBox(query) {
    if (query.length < 2) {
        elements.suggestionsBox.classList.add("hidden");
        return;
    }

    const matches = LOCAL_DATABASE.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

    if (matches.length === 0) {
        elements.suggestionsBox.classList.add("hidden");
        return;
    }

    elements.suggestionsBox.innerHTML = "";
    matches.forEach(item => {
        const div = document.createElement("div");
        div.className = "suggestion-item";
        div.innerHTML = `
            <img src="${item.image}" class="suggestion-poster" alt="">
            <div class="suggestion-info">
                <span class="suggestion-title">${item.name}</span>
                <span class="suggestion-meta">${item.type === 'movie' ? 'Movie' : 'TV Show'} &bull; ${item.year}</span>
            </div>
        `;
        div.addEventListener("click", () => {
            elements.suggestionsBox.classList.add("hidden");
            openMovieDetails(item.id);
        });
        elements.suggestionsBox.appendChild(div);
    });
    
    elements.suggestionsBox.classList.remove("hidden");
}

// Fetch from TVmaze (no key)
async function fetchFromTVmaze(query) {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("TVmaze failed");
    const data = await response.json();
    
    return data.map(item => {
        const s = item.show;
        return {
            id: `tvmaze-${s.id}`,
            name: s.name,
            type: "show", // TVmaze is tv shows
            genres: s.genres || [],
            rating: s.rating ? s.rating.average || 0 : 0,
            year: s.premiered ? parseInt(s.premiered.substring(0, 4)) : null,
            runtime: s.runtime || s.averageRuntime || null,
            language: s.language || "Unknown",
            image: s.image ? s.image.medium || s.image.original : null,
            summary: s.summary ? stripHTML(s.summary) : "No overview available.",
            status: s.status || "Unknown",
            premiered: s.premiered || "Unknown",
            network: s.network ? s.network.name : (s.webChannel ? s.webChannel.name : "Unknown"),
            cast: null // Will fetch details later
        };
    });
}

// Fetch from TMDb
async function fetchFromTMDb(query) {
    const key = state.apiConfig.tmdbKey;
    const response = await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${key}&query=${encodeURIComponent(query)}&include_adult=false`);
    if (!response.ok) throw new Error("TMDb search failed");
    const data = await response.json();
    
    // Genre maps for fast fallback
    const tmdbGenreMap = {
        28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
        99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
        27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Sci-Fi",
        10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western", 10759: "Action & Adventure",
        10762: "Kids", 10765: "Sci-Fi & Fantasy", 10768: "War & Politics"
    };

    return data.results
        .filter(item => item.media_type === "movie" || item.media_type === "tv")
        .map(item => {
            const isMovie = item.media_type === "movie";
            const mappedGenres = (item.genre_ids || []).map(id => tmdbGenreMap[id]).filter(Boolean);
            const dateStr = isMovie ? item.release_date : item.first_air_date;
            
            return {
                id: `tmdb-${item.id}`,
                name: isMovie ? item.title : item.name,
                type: isMovie ? "movie" : "show",
                genres: mappedGenres,
                rating: item.vote_average || 0,
                year: dateStr ? parseInt(dateStr.substring(0, 4)) : null,
                runtime: null, // Fetched dynamically on detail load
                language: item.original_language ? item.original_language.toUpperCase() : "EN",
                image: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null,
                backdrop: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : null,
                summary: item.overview || "No description available.",
                status: "Released",
                premiered: dateStr || "Unknown",
                network: "TMDb Media",
                cast: null
            };
        });
}

// Fetch from OMDb
async function fetchFromOMDb(query) {
    const key = state.apiConfig.omdbKey;
    const response = await fetch(`https://www.omdbapi.com/?apikey=${key}&s=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("OMDb search failed");
    const data = await response.json();
    
    if (data.Response === "False") return [];
    
    return data.Search.map(item => {
        const isMovie = item.Type === "movie";
        return {
            id: `omdb-${item.imdbID}`,
            name: item.Title,
            type: isMovie ? "movie" : "show",
            genres: [], // OMDb search lists no genres, we get them on detail click
            rating: 0,  // Fetch on detail
            year: item.Year ? parseInt(item.Year.substring(0, 4)) : null,
            runtime: null,
            language: "EN",
            image: item.Poster !== "N/A" ? item.Poster : null,
            summary: "Details are fetched dynamically. Click details to load plot.",
            status: "Released",
            premiered: item.Year || "Unknown",
            network: "IMDb Release",
            cast: null
        };
    });
}

// Get specific details for OMDb or TMDb item on detail view click
async function fetchItemDetails(item) {
    const parts = item.id.split("-");
    const source = parts[0];
    const rawId = parts[1];

    if (source === "local") return item; // Already complete

    if (source === "tvmaze") {
        try {
            // Fetch TVmaze Cast
            const response = await fetch(`https://api.tvmaze.com/shows/${rawId}/cast`);
            if (response.ok) {
                const castData = await response.json();
                item.cast = castData.slice(0, 6).map(c => ({
                    name: c.person.name,
                    character: c.character.name,
                    image: c.person.image ? c.person.image.medium : null
                }));
            }
        } catch (e) { console.error("TVmaze cast fetch failed: ", e); }
        return item;
    }

    if (source === "tmdb" && state.apiConfig.tmdbKey) {
        const key = state.apiConfig.tmdbKey;
        const isMovie = item.type === "movie";
        const path = isMovie ? `movie/${rawId}` : `tv/${rawId}`;
        
        try {
            const detailResponse = await fetch(`https://api.themoviedb.org/3/${path}?api_key=${key}`);
            const creditsResponse = await fetch(`https://api.themoviedb.org/3/${path}/credits?api_key=${key}`);
            
            if (detailResponse.ok) {
                const details = await detailResponse.json();
                item.runtime = isMovie ? details.runtime : (details.episode_run_time ? details.episode_run_time[0] : null);
                item.status = details.status || item.status;
                item.network = isMovie 
                    ? (details.production_companies && details.production_companies[0] ? details.production_companies[0].name : item.network)
                    : (details.networks && details.networks[0] ? details.networks[0].name : item.network);
                if (details.genres) {
                    item.genres = details.genres.map(g => g.name);
                }
                item.summary = details.overview || item.summary;
            }
            
            if (creditsResponse.ok) {
                const credits = await creditsResponse.json();
                item.cast = credits.cast.slice(0, 6).map(c => ({
                    name: c.name,
                    character: c.character,
                    image: c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : null
                }));
            }
        } catch (e) { console.error("TMDb detailed fetch error: ", e); }
        return item;
    }

    if (source === "omdb" && state.apiConfig.omdbKey) {
        const key = state.apiConfig.omdbKey;
        try {
            const response = await fetch(`https://www.omdbapi.com/?apikey=${key}&i=${rawId}&plot=full`);
            if (response.ok) {
                const d = await response.json();
                item.genres = d.Genre ? d.Genre.split(", ") : [];
                item.rating = d.imdbRating ? parseFloat(d.imdbRating) || 0 : 0;
                item.runtime = d.Runtime ? parseInt(d.Runtime) || null : null;
                item.summary = d.Plot !== "N/A" ? d.Plot : item.summary;
                item.status = "Released";
                item.premiered = d.Released || item.premiered;
                item.network = d.Production !== "N/A" ? d.Production : "Unknown";
                item.language = d.Language || item.language;
                if (d.Actors && d.Actors !== "N/A") {
                    item.cast = d.Actors.split(", ").map(actorName => ({
                        name: actorName,
                        character: "Actor",
                        image: null
                    }));
                }
            }
        } catch (e) { console.error("OMDb detailed fetch error: ", e); }
        return item;
    }

    return item;
}

// Test key connection
async function testAndSaveKey(api) {
    const isTmdb = api === "tmdb";
    const key = isTmdb ? elements.tmdbApiKey.value.trim() : elements.omdbApiKey.value.trim();
    
    if (!key) {
        showToast(`Please enter a valid ${api.toUpperCase()} key`, "info");
        return;
    }

    elements.apiStatusBanner.className = "api-status-banner status-loading";
    elements.apiStatusBanner.querySelector(".status-msg").textContent = "Validating key connection...";
    elements.apiStatusBanner.classList.remove("hidden");

    let url = "";
    if (isTmdb) {
        url = `https://api.themoviedb.org/3/movie/popular?api_key=${key}&page=1`;
    } else {
        url = `https://www.omdbapi.com/?apikey=${key}&s=Batman`;
    }

    try {
        const res = await fetch(url);
        if (res.ok) {
            const data = await res.json();
            
            // OMDb returns a JSON block with Response: "False" if key is bad
            if (!isTmdb && data.Response === "False") {
                throw new Error("OMDb authentication failed");
            }

            elements.apiStatusBanner.className = "api-status-banner status-success";
            elements.apiStatusBanner.querySelector(".status-msg").textContent = "Key verified successfully!";
            
            // Save Key
            if (isTmdb) {
                state.apiConfig.tmdbKey = key;
            } else {
                state.apiConfig.omdbKey = key;
            }
            saveConfig();
            updateSourceBadge();
            showToast(`${api.toUpperCase()} key is verified and active!`, "success");
            
            // Trigger refresh
            handleSearch(elements.searchInput.value.trim());
        } else {
            throw new Error("Bad response status");
        }
    } catch (e) {
        console.error(e);
        elements.apiStatusBanner.className = "api-status-banner status-error";
        elements.apiStatusBanner.querySelector(".status-msg").textContent = "Verification failed. Check spelling.";
        showToast("Invalid key. Verification failed.", "info");
    }
}

// ==========================================
// 10. Watchlist Management
// ==========================================
function toggleWatchlist(id) {
    const isSaved = state.watchlist.some(item => item.id === id);
    
    if (isSaved) {
        // Remove
        state.watchlist = state.watchlist.filter(item => item.id !== id);
        localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(state.watchlist));
        updateWatchlistBadge();
        showToast("Removed from watchlist", "info");
    } else {
        // Find movie details in current results
        const movie = state.currentResults.find(item => item.id === id);
        if (movie) {
            state.watchlist.push(movie);
            localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(state.watchlist));
            updateWatchlistBadge();
            showToast("Added to watchlist!", "success");
        }
    }
    
    // Refresh screens
    if (state.activeTab === "watchlist") {
        renderWatchlist();
    } else {
        filterAndSortResults();
    }

    // If modal is open, sync modal buttons
    syncModalWatchlistBtn(id);
}

// Handle syncing bookmark states in the modal
function syncModalWatchlistBtn(id) {
    const isSaved = state.watchlist.some(item => item.id === id);
    if (isSaved) {
        elements.btnModalWatchlistText.textContent = "Remove Watchlist";
        elements.btnModalWatchlist.classList.remove("btn-primary");
        elements.btnModalWatchlist.classList.add("btn-secondary");
        elements.btnModalWatchlist.querySelector(".inline-bookmark-icon").style.fill = "var(--accent)";
    } else {
        elements.btnModalWatchlistText.textContent = "Add to Watchlist";
        elements.btnModalWatchlist.classList.remove("btn-secondary");
        elements.btnModalWatchlist.classList.add("btn-primary");
        elements.btnModalWatchlist.querySelector(".inline-bookmark-icon").style.fill = "none";
    }
}

// ==========================================
// 11. Modal Detail Manager & Surprise Me
// ==========================================
async function openMovieDetails(id) {
    // 1. Locate movie
    let movie = state.currentResults.find(item => item.id === id);
    if (!movie) {
        // Fallback search in watchlist
        movie = state.watchlist.find(item => item.id === id);
    }
    if (!movie) return;

    // 2. Clear previous modal info
    elements.modalTitle.textContent = "Loading...";
    elements.modalRating.textContent = "-";
    elements.modalYear.textContent = "-";
    elements.modalRuntime.textContent = "-";
    elements.modalLanguage.textContent = "-";
    elements.modalOverview.textContent = "";
    elements.modalGenres.innerHTML = "";
    elements.modalStatus.textContent = "-";
    elements.modalPremiered.textContent = "-";
    elements.modalNetwork.textContent = "-";
    elements.modalCastGrid.innerHTML = "";
    elements.modalCastSection.classList.add("hidden");

    // Open Modal Panel loading screen
    openModal(elements.detailsModal);

    // 3. Fetch detailed data (actors, runtime, genres)
    movie = await fetchItemDetails(movie);
    
    // 4. Populate Modal details
    elements.modalTitle.textContent = movie.name;
    elements.modalRating.textContent = movie.rating && movie.rating > 0 ? movie.rating.toFixed(1) : "N/A";
    elements.modalYear.textContent = movie.year || "N/A";
    elements.modalRuntime.textContent = movie.runtime ? `${movie.runtime} mins` : "N/A";
    elements.modalLanguage.textContent = movie.language || "Unknown";
    elements.modalTypeBadge.textContent = movie.type === "movie" ? "MOVIE" : "TV SHOW";
    
    const bannerUrl = movie.backdrop ? movie.backdrop : (movie.image ? movie.image : "");
    elements.modalBanner.style.backgroundImage = bannerUrl ? `url('${bannerUrl}')` : "none";
    
    // Use an inline SVG fallback in the modal if no poster is available
    elements.modalPoster.src = movie.image ? movie.image : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300'><rect width='200' height='300' fill='%23111' /><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23666' font-family='sans-serif' font-size='14'>No Poster</text></svg>";
    elements.modalPoster.alt = movie.name;

    // Overview
    elements.modalOverview.textContent = movie.summary;
    
    // Genres
    if (movie.genres && movie.genres.length > 0) {
        movie.genres.forEach(genre => {
            const badge = document.createElement("span");
            badge.className = "genre-chip active";
            badge.style.cursor = "default";
            badge.textContent = genre;
            elements.modalGenres.appendChild(badge);
        });
    } else {
        elements.modalGenres.innerHTML = `<span style="font-size:12px; color:var(--text-muted);">No genres listed</span>`;
    }

    // Meta details
    elements.modalStatus.textContent = movie.status || "-";
    elements.modalPremiered.textContent = movie.premiered || "-";
    elements.modalNetwork.textContent = movie.network || "-";

    // Cast details
    if (movie.cast && movie.cast.length > 0) {
        elements.modalCastSection.classList.remove("hidden");
        movie.cast.forEach(actor => {
            const card = document.createElement("div");
            card.className = "cast-member";
            const avatar = actor.image ? actor.image : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=120&auto=format&fit=crop";
            card.innerHTML = `
                <img src="${avatar}" alt="${actor.name}" class="cast-avatar" loading="lazy">
                <span class="cast-name" title="${actor.name}">${actor.name}</span>
                <span class="cast-character" title="${actor.character}">${actor.character}</span>
            `;
            elements.modalCastGrid.appendChild(card);
        });
    }

    // Sync button listeners
    syncModalWatchlistBtn(movie.id);
    
    // Clear and clone to avoid stacked listeners
    const oldBtn = elements.btnModalWatchlist;
    const newBtn = oldBtn.cloneNode(true);
    oldBtn.parentNode.replaceChild(newBtn, oldBtn);
    elements.btnModalWatchlist = newBtn;
    
    elements.btnModalWatchlist.addEventListener("click", () => {
        toggleWatchlist(movie.id);
    });
}

// "Surprise Me!" Picker logic
function handleSurpriseMe() {
    // 1. Choose from local database
    const randomIdx = Math.floor(Math.random() * LOCAL_DATABASE.length);
    const item = LOCAL_DATABASE[randomIdx];
    
    showToast(`Discovering cinematic anomaly...`, "info");
    
    // Quick load effect
    setTimeout(() => {
        openMovieDetails(item.id);
    }, 400);
}

// ==========================================
// 12. Helper & Overlay Operations
// ==========================================
function openModal(modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Freeze scroll
}

function closeModal(modal) {
    modal.classList.remove("active");
    document.body.style.overflow = ""; // Free scroll
    
    // Clear status banner in settings modal
    if (modal === elements.settingsModal) {
        elements.apiStatusBanner.classList.add("hidden");
    }
}

// HTML stripper for TVmaze response strings
function stripHTML(str) {
    return str.replace(/<\/?[^>]+(>|$)/g, "");
}

// Storage Helpers
function saveConfig() {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(state.apiConfig));
}

// Custom alert toast systems
function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast`;
    
    const icon = type === "success" 
        ? `<svg class="toast-success-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
           </svg>`
        : `<svg class="toast-info-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
           </svg>`;
           
    toast.innerHTML = `
        ${icon}
        <span>${message}</span>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Trigger transition
    setTimeout(() => {
        toast.classList.add("show");
    }, 10);
    
    // Remove after 3s
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}
