/**
 * MK_PROMPTS_WORLD - Core JavaScript Controller
 */

// ==========================================
// 1. DEFAULT DATASET CONFIGURATION
// ==========================================
const DEFAULT_PROMPTS = [
  {
    id: "prompt_1",
    title: "Long Distance Love Flight Art",
    category: "long-distance",
    tags: ["love", "flight", "distance", "world-map", "aesthetic"],
    description: "Two lovers connected across the world via a glowing golden flight and soft red flowers.",
    imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "A stunning 4K realistic digital illustration, long-distance love story, a boy sitting in {boy_city} looking at his phone, and a girl sitting in {girl_city} looking at her phone, connected by a glowing golden trail of a flying flight with flying pink hearts and {flower_type}, backdrop is a starry night sky with a luminous world map overlay, highly detailed, aesthetic vibes, realistic art style, cinematic lighting --ar 16:9",
    customizationQuestions: [
      { placeholder: "{boy_city}", label: "Boy's City Name", defaultValue: "New York" },
      { placeholder: "{girl_city}", label: "Girl's City Name", defaultValue: "Tokyo" },
      { placeholder: "{flower_type}", label: "Flowing Flowers", defaultValue: "red roses" }
    ],
    copies: 245
  },
  {
    id: "prompt_2",
    title: "Realistic Pixar Style Couple Poster",
    category: "poster",
    tags: ["couple", "pixar-style", "3d", "love", "realistic"],
    description: "A beautiful 3D cartoon style realistic poster of a couple sitting on a giant cloud next to a window plane.",
    imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "A beautiful 3D digital illustration, realistic 4K poster of a couple: a boy wearing a {boy_outfit} and a girl wearing a {girl_outfit}, sitting together on a soft fluffy cloud next to a window of a flying flight, holding hands, romantic expression, flowers and hearts flowing in the air, glowing {lighting_style} light, deep purple sky in the background, art style inspired by Disney Pixar, 8k resolution --ar 4:5",
    customizationQuestions: [
      { placeholder: "{boy_outfit}", label: "Boy's Clothing", defaultValue: "black hoodie" },
      { placeholder: "{girl_outfit}", label: "Girl's Clothing", defaultValue: "pink sweater" },
      { placeholder: "{lighting_style}", label: "Lighting Aura", defaultValue: "golden hours" }
    ],
    copies: 389
  },
  {
    id: "prompt_3",
    title: "Aesthetic Sunset Lovers Silhouette",
    category: "love",
    tags: ["sunset", "couple", "silhouette", "love", "aesthetic"],
    description: "Warm sunset silhouette of two lovers standing under a glowing arch of flowers.",
    imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "A scenic romantic digital art illustration of two lovers in silhouette standing under a beautiful glowing archway of {arch_flowers}, {sunset_colors} sunset sky, flying birds, gentle warm light rays, dreamy aesthetic style, highly detailed, realistic texture, 4K resolution --ar 16:9",
    customizationQuestions: [
      { placeholder: "{arch_flowers}", label: "Flowers on Arch", defaultValue: "red roses and white lilies" },
      { placeholder: "{sunset_colors}", label: "Sunset Sky Colors", defaultValue: "warm orange and deep magenta" }
    ],
    copies: 154
  },
  {
    id: "prompt_4",
    title: "Paper airplane Map Love Path",
    category: "long-distance",
    tags: ["flight", "paper-plane", "world-map", "love", "art"],
    description: "A world map with flight paths forming a giant heart, surrounded by spring flowers.",
    imageUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "An aesthetic realistic poster of a {table_material} background, a glowing paper world map resting on it, multiple golden glowing flight paths connecting various cities and forming a giant shining heart outline, red roses and {flower_type} flowing around the borders, magical atmosphere, warm cinematic lighting, high-detail texture --ar 16:9",
    customizationQuestions: [
      { placeholder: "{table_material}", label: "Table Background Material", defaultValue: "dark wooden table" },
      { placeholder: "{flower_type}", label: "Flowering Blossom Type", defaultValue: "pink cherry blossoms" }
    ],
    copies: 112
  },
  {
    id: "prompt_5",
    title: "Aesthetic Vintage Long Distance Love Letter",
    category: "aesthetic",
    tags: ["vintage", "love-letter", "rose", "aesthetic"],
    description: "A vintage letter written in cursive on a desk surrounded by petals and a flying paper plane.",
    imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "Flatlay aesthetic photo of a vintage love letter with elegant cursive handwriting, resting on a dark rustic table, surrounded by scattered {petal_color} rose petals, a single burning candle, a miniature brass compass, and a small {metal_type} paper airplane, soft warm shadows, romantic moody lighting, 4K realistic shot --ar 16:9",
    customizationQuestions: [
      { placeholder: "{petal_color}", label: "Rose Petals Color", defaultValue: "crimson red" },
      { placeholder: "{metal_type}", label: "Compass/Plane Metal", defaultValue: "antique gold" }
    ],
    copies: 98
  }
];

const DEFAULT_ADMIN = {
  adminName: "MK PROMPTS WORLD",
  instaUsername: "@mk_prompts_world",
  instaLink: "https://www.instagram.com/mk_prompts_world",
  instaFollowers: "120K followers",
  adminLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80"
};

// ==========================================
// 2. STATE MANAGER & INITIALIZATION
// ==========================================
class StateManager {
  constructor() {
    this.prompts = [];
    this.adminSettings = {};
    this.visits = 0;
    this.totalCopies = 0;
    this.feedbacks = [];
    this.activePrompt = null;
    this.customizedText = "";
    
    this.init();
  }

  init() {
    try {
      // Load or set default prompts
      if (!localStorage.getItem("mk_prompts")) {
        localStorage.setItem("mk_prompts", JSON.stringify(DEFAULT_PROMPTS));
      }
      this.prompts = JSON.parse(localStorage.getItem("mk_prompts"));

      // Load or set default admin settings
      if (!localStorage.getItem("mk_admin")) {
        localStorage.setItem("mk_admin", JSON.stringify(DEFAULT_ADMIN));
      }
      this.adminSettings = JSON.parse(localStorage.getItem("mk_admin"));

      // Load or set visits
      if (!localStorage.getItem("mk_visits")) {
        localStorage.setItem("mk_visits", "0");
      }
      this.visits = parseInt(localStorage.getItem("mk_visits"), 10);

      // Load feedbacks
      if (!localStorage.getItem("mk_feedbacks")) {
        localStorage.setItem("mk_feedbacks", JSON.stringify([]));
      }
      this.feedbacks = JSON.parse(localStorage.getItem("mk_feedbacks"));
    } catch (e) {
      console.warn("localStorage access blocked. Falling back to memory storage.", e);
      this.prompts = DEFAULT_PROMPTS;
      this.adminSettings = DEFAULT_ADMIN;
      this.visits = 1;
      this.feedbacks = [];
    }

    this.calculateTotals();
  }

  calculateTotals() {
    this.totalCopies = this.prompts.reduce((acc, p) => acc + (p.copies || 0), 0);
  }

  savePrompts() {
    try {
      localStorage.setItem("mk_prompts", JSON.stringify(this.prompts));
    } catch (e) {
      console.warn("Could not save prompts to localStorage.", e);
    }
    this.calculateTotals();
  }

  saveAdminSettings() {
    try {
      localStorage.setItem("mk_admin", JSON.stringify(this.adminSettings));
    } catch (e) {
      console.warn("Could not save settings to localStorage.", e);
    }
  }

  incrementVisits() {
    this.visits += 1;
    try {
      localStorage.setItem("mk_visits", this.visits.toString());
    } catch (e) {
      console.warn("Could not increment visits in localStorage.", e);
    }
  }

  incrementCopy(promptId) {
    const prompt = this.prompts.find(p => p.id === promptId);
    if (prompt) {
      prompt.copies = (prompt.copies || 0) + 1;
      this.savePrompts();
    }
  }

  addFeedback(name, rating, comment) {
    const newFeedback = {
      name: name || "Anonymous User",
      rating: parseInt(rating, 10),
      comment: comment || "",
      date: new Date().toLocaleDateString()
    };
    this.feedbacks.push(newFeedback);
    localStorage.setItem("mk_feedbacks", JSON.stringify(this.feedbacks));
  }

  deleteFeedbackAll() {
    this.feedbacks = [];
    localStorage.setItem("mk_feedbacks", JSON.stringify([]));
  }

  addPrompt(promptObj) {
    this.prompts.unshift(promptObj); // add to top
    this.savePrompts();
  }

  deletePrompt(promptId) {
    this.prompts = this.prompts.filter(p => p.id !== promptId);
    this.savePrompts();
  }
}

const state = new StateManager();

// ==========================================
// 3. LANDING SCREEN & PLANE ANIMATOR
// ==========================================
function initializeApp() {
  state.incrementVisits();
  setupUI();
  setupFlightPathAnimation();
  startFloatingHearts();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

// Animate paper flight along smooth curve using SVG geometry
function setupFlightPathAnimation() {
  const mapPath = document.querySelector(".map-path");
  const airplaneNode = document.getElementById("airplane-node");
  
  if (!mapPath || !airplaneNode) return;

  const pathLength = mapPath.getTotalLength();
  let progress = 0;
  const speed = 0.0025; // Speed multiplier

  function animateFlight() {
    progress += speed;
    if (progress > 1) {
      progress = 0;
    }

    const currentLength = progress * pathLength;
    const point = mapPath.getPointAtLength(currentLength);
    
    // Get direction/rotation
    const nextLength = Math.min(currentLength + 2, pathLength);
    const nextPoint = mapPath.getPointAtLength(nextLength);
    const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180 / Math.PI;

    // Convert viewBox coordinate percentages to parent client width/height
    const svg = document.querySelector(".world-map-svg");
    const rect = svg.getBoundingClientRect();
    
    // SVG viewbox is 1000 x 500
    const scaleX = rect.width / 1000;
    const scaleY = rect.height / 500;

    // Position airplane relative to SVG origin
    const xPos = point.x * scaleX;
    const yPos = point.y * scaleY;

    // Offset airplane-node to center it
    airplaneNode.style.opacity = progress < 0.05 || progress > 0.95 ? 0 : 1;
    airplaneNode.style.transform = `translate(${xPos - 22}px, ${yPos - 22}px) rotate(${angle}deg)`;

    requestAnimationFrame(animateFlight);
  }

  // Adjust on resize
  window.addEventListener("resize", () => {
    // Animate loop will automatically recalculate bounding rect
  });

  // Start loop after a tiny delay
  setTimeout(animateFlight, 500);
}

// Background Floating Hearts and Flowers
function startFloatingHearts() {
  const container = document.getElementById("particles-container");
  if (!container) return;

  const symbols = ["❤️", "🌸", "💖", "✈️", "🌹", "✨", "💌"];

  setInterval(() => {
    // Don't clutter if tab is hidden
    if (document.hidden) return;

    const particle = document.createElement("div");
    particle.className = "floating-particle";
    
    // Random symbol
    particle.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    
    // Random position & size
    const size = Math.floor(Math.random() * 20) + 12; // 12px to 32px
    particle.style.fontSize = `${size}px`;
    particle.style.left = `${Math.random() * 100}vw`;
    
    // Random velocity & delay
    const duration = Math.random() * 6 + 6; // 6s to 12s
    particle.style.animationDuration = `${duration}s`;
    
    // Add to container
    container.appendChild(particle);
    
    // Remove after completion
    setTimeout(() => {
      particle.remove();
    }, duration * 1000);
  }, 800);
}

// ==========================================
// 4. MAIN USER INTERFACE CONTROLLER
// ==========================================
function setupUI() {
  // Elements
  const enterBtn = document.getElementById("enter-btn");
  const introScreen = document.getElementById("intro-screen");
  const mainContent = document.getElementById("main-content");
  
  // Enter button handler
  enterBtn.addEventListener("click", () => {
    introScreen.classList.add("fade-out");
    mainContent.classList.remove("hidden");
    // Wait for transition, then completely hide intro screen to release resources
    setTimeout(() => {
      introScreen.style.display = "none";
    }, 800);
  });

  // Populate Admin settings UI
  updatePublicProfileUI();

  // Load Prompt Cards Grid
  renderGalleryGrid();

  // Search filter listeners
  const searchBar = document.getElementById("search-bar");
  const clearSearchBtn = document.getElementById("clear-search-btn");

  searchBar.addEventListener("input", (e) => {
    const query = e.target.value;
    if (query.length > 0) {
      clearSearchBtn.classList.remove("hidden");
    } else {
      clearSearchBtn.classList.add("hidden");
    }
    filterAndRender();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchBar.value = "";
    clearSearchBtn.classList.add("hidden");
    filterAndRender();
    searchBar.focus();
  });

  // Category tags listeners
  const catTags = document.querySelectorAll(".cat-tag");
  catTags.forEach(tag => {
    tag.addEventListener("click", (e) => {
      catTags.forEach(t => t.classList.remove("active"));
      e.target.classList.add("active");
      filterAndRender();
    });
  });

  // Setup Modals
  setupModalsLogic();
}

function updatePublicProfileUI() {
  document.getElementById("header-admin-name").innerText = state.adminSettings.adminName;
  document.getElementById("admin-logo-img").src = state.adminSettings.adminLogo;
  document.getElementById("insta-username-text").innerText = state.adminSettings.instaUsername;
  document.getElementById("insta-followers-text").innerText = state.adminSettings.instaFollowers;
  document.getElementById("insta-badge-link").href = state.adminSettings.instaLink;
  document.getElementById("follow-promo-insta-link").href = state.adminSettings.instaLink;

  // Sync dashboard defaults as well
  document.getElementById("settings-admin-name").value = state.adminSettings.adminName;
  document.getElementById("settings-insta-username").value = state.adminSettings.instaUsername;
  document.getElementById("settings-insta-link").value = state.adminSettings.instaLink;
  document.getElementById("settings-insta-followers").value = state.adminSettings.instaFollowers;
  document.getElementById("settings-logo-preview").src = state.adminSettings.adminLogo;
  document.getElementById("dash-admin-name").innerText = state.adminSettings.adminName;
  document.getElementById("dash-admin-avatar-img").src = state.adminSettings.adminLogo;

  const savedPassword = localStorage.getItem("mk_admin_password") || "mkloveart";
  const pwdInput = document.getElementById("settings-admin-password");
  if (pwdInput) pwdInput.value = savedPassword;
}

// Render Gallery Grid Cards
function renderGalleryGrid(filteredPrompts = state.prompts) {
  const grid = document.getElementById("gallery-grid");
  const noResults = document.getElementById("no-results-view");
  const resultsCounter = document.getElementById("results-counter");

  grid.innerHTML = "";
  resultsCounter.innerText = `${filteredPrompts.length} Prompts Found`;

  if (filteredPrompts.length === 0) {
    noResults.classList.remove("hidden");
    return;
  } else {
    noResults.classList.add("hidden");
  }

  filteredPrompts.forEach(p => {
    const card = document.createElement("div");
    card.className = "prompt-card";
    card.setAttribute("data-id", p.id);

    const tagsHtml = p.tags.map(t => `<span class="tag">#${t}</span>`).join("");
    const isCustomizable = p.customizationQuestions && p.customizationQuestions.length > 0;
    const customizableBadge = isCustomizable ? `<span class="customizable-badge">⚡ Custom</span>` : "";

    card.innerHTML = `
      <div class="card-image-wrapper">
        <span class="card-category-badge">${p.category}</span>
        ${customizableBadge}
        <img src="${p.imageUrl}" alt="${p.title}" loading="lazy">
        <div class="card-hover-overlay">
          <span class="view-prompt-badge">View Prompt</span>
        </div>
      </div>
      <div class="card-content">
        <div class="card-tags">${tagsHtml}</div>
        <h4 class="card-title">${p.title}</h4>
        <p class="card-description">${p.description}</p>
        <div class="card-footer">
          <span class="copies-count">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>${p.copies || 0} copies</span>
          </span>
          <button class="card-action-btn view-details-trigger">
            <span>Details</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    // Click handler for details
    card.addEventListener("click", (e) => {
      // Don't trigger modal if user clicked something else specific
      openPromptDetailModal(p);
    });

    grid.appendChild(card);
  });
}

// Live Filtering Logic
function filterAndRender() {
  const searchBar = document.getElementById("search-bar");
  const query = searchBar.value.toLowerCase().trim();
  
  const activeCatTag = document.querySelector(".cat-tag.active");
  const activeCategory = activeCatTag ? activeCatTag.getAttribute("data-category") : "all";

  let filtered = state.prompts;

  // Filter category
  if (activeCategory !== "all") {
    if (activeCategory === "customizable") {
      filtered = filtered.filter(p => p.customizationQuestions && p.customizationQuestions.length > 0);
    } else {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
  }

  // Filter search terms
  if (query.length > 0) {
    filtered = filtered.filter(p => {
      return p.title.toLowerCase().includes(query) ||
             p.description.toLowerCase().includes(query) ||
             p.originalPrompt.toLowerCase().includes(query) ||
             p.tags.some(t => t.toLowerCase().includes(query));
    });
  }

  renderGalleryGrid(filtered);
}

// ==========================================
// 5. MODALS & POPUPS SYSTEM
// ==========================================
function setupModalsLogic() {
  const overlay = document.getElementById("modal-overlay");
  const closeBtns = document.querySelectorAll(".modal-close-btn, .popup-close-btn");

  closeBtns.forEach(btn => {
    btn.addEventListener("click", closeAllModals);
  });

  overlay.addEventListener("click", closeAllModals);

  // Keyboard escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
    }
  });

  // Setup Copy prompt action buttons
  const copyBtn = document.getElementById("copy-prompt-btn");
  copyBtn.addEventListener("click", () => {
    if (state.activePrompt) {
      const textToCopy = document.getElementById("detail-prompt-text").innerText;
      copyTextToClipboard(textToCopy);
      
      // Update counts
      state.incrementCopy(state.activePrompt.id);
      renderGalleryGrid(); // Refresh showcase metrics
      
      // Close detail modal, wait, trigger success follow-up popup
      closeAllModals();
      setTimeout(() => {
        openPopupModal("follow-popup-modal");
      }, 350);
    }
  });

  // Setup Customize Trigger
  const customizeTrigger = document.getElementById("customize-trigger-btn");
  customizeTrigger.addEventListener("click", () => {
    if (state.activePrompt) {
      closeAllModals();
      setTimeout(() => {
        openCustomizeModal(state.activePrompt);
      }, 350);
    }
  });

  // Apply customizations inputs button
  const applyCustBtn = document.getElementById("apply-customizations-btn");
  applyCustBtn.addEventListener("click", () => {
    applyCustomizations();
  });

  // Copy customized output button
  const copyCustomizedBtn = document.getElementById("copy-customized-prompt-btn");
  copyCustomizedBtn.addEventListener("click", () => {
    if (state.activePrompt && state.customizedText) {
      copyTextToClipboard(state.customizedText);
      state.incrementCopy(state.activePrompt.id);
      renderGalleryGrid();

      closeAllModals();
      setTimeout(() => {
        openPopupModal("follow-popup-modal");
      }, 350);
    }
  });

  // Feedback Trigger
  const feedbackTriggerBtn = document.getElementById("feedback-trigger-btn");
  feedbackTriggerBtn.addEventListener("click", () => {
    openModal("feedback-modal");
  });

  // Star Rating Picker
  const stars = document.querySelectorAll(".rating-star");
  const ratingLabel = document.getElementById("rating-label-text");
  let selectedRating = 0;

  stars.forEach(star => {
    star.addEventListener("click", (e) => {
      selectedRating = parseInt(e.target.getAttribute("data-rating"), 10);
      stars.forEach(s => {
        const r = parseInt(s.getAttribute("data-rating"), 10);
        if (r <= selectedRating) {
          s.classList.add("selected");
        } else {
          s.classList.remove("selected");
        }
      });
      
      const labels = ["Poor", "Fair", "Good", "Very Good", "Excellent!"];
      ratingLabel.innerText = `${selectedRating} Star - ${labels[selectedRating - 1]}`;
    });
  });

  // Feedback Submit
  const submitFeedbackBtn = document.getElementById("submit-feedback-btn");
  submitFeedbackBtn.addEventListener("click", () => {
    const feedbackName = document.getElementById("feedback-name").value;
    const feedbackComments = document.getElementById("feedback-comments").value;

    if (selectedRating === 0) {
      showToast("Please choose a rating star!");
      return;
    }

    state.addFeedback(feedbackName, selectedRating, feedbackComments);
    showToast("Feedback submitted successfully. Thank you! 💖");
    
    // Reset form
    document.getElementById("feedback-name").value = "";
    document.getElementById("feedback-comments").value = "";
    stars.forEach(s => s.classList.remove("selected"));
    ratingLabel.innerText = "Select rating";
    selectedRating = 0;

    closeAllModals();
  });

  // Creator Portal Trigger Login
  const creatorPortalBtn = document.getElementById("creator-portal-btn");
  const adminLogoClick = document.getElementById("admin-logo-click");

  const openAdminPortal = () => {
    if (sessionStorage.getItem("mk_logged_in") === "true") {
      openAdminDashboard();
    } else {
      openModal("admin-login-modal");
    }
  };

  creatorPortalBtn.addEventListener("click", openAdminPortal);
  adminLogoClick.addEventListener("click", openAdminPortal);

  // Admin login key submission
  const adminLoginBtn = document.getElementById("admin-login-btn");
  const adminPasswordInput = document.getElementById("admin-password");
  const loginErrorMsg = document.getElementById("login-error-msg");

  adminLoginBtn.addEventListener("click", () => {
    const password = adminPasswordInput.value;
    const currentPassword = localStorage.getItem("mk_admin_password") || "mkloveart";
    if (password === currentPassword) {
      sessionStorage.setItem("mk_logged_in", "true");
      loginErrorMsg.classList.add("hidden");
      adminPasswordInput.value = "";
      closeAllModals();
      
      setTimeout(() => {
        openAdminDashboard();
      }, 350);
    } else {
      loginErrorMsg.classList.remove("hidden");
    }
  });

  adminPasswordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      adminLoginBtn.click();
    }
  });
}

// Open Prompt Detail View
function openPromptDetailModal(promptObj) {
  state.activePrompt = promptObj;

  document.getElementById("detail-image").src = promptObj.imageUrl;
  document.getElementById("detail-title").innerText = promptObj.title;
  document.getElementById("detail-desc").innerText = promptObj.description;
  document.getElementById("detail-prompt-text").innerText = promptObj.originalPrompt;

  // Tags list
  const tagsContainer = document.getElementById("detail-tags");
  tagsContainer.innerHTML = promptObj.tags.map(t => `<span class="tag">#${t}</span>`).join("");

  // Check if customizable
  const customizeTrigger = document.getElementById("customize-trigger-btn");
  if (promptObj.customizationQuestions && promptObj.customizationQuestions.length > 0) {
    customizeTrigger.classList.remove("hidden");
  } else {
    customizeTrigger.classList.add("hidden");
  }

  // Set original badge
  document.getElementById("custom-badge-indicator").className = "prompt-version-badge";
  document.getElementById("custom-badge-indicator").innerText = "Original";

  openModal("prompt-detail-modal");
}

// Open Prompt Customize View
function openCustomizeModal(promptObj) {
  state.activePrompt = promptObj;
  state.customizedText = "";

  document.getElementById("custom-preview-img").src = promptObj.imageUrl;
  document.getElementById("custom-preview-title").innerText = promptObj.title;
  document.getElementById("customized-prompt-output").innerText = "Answer the questions on the left to see your customized prompt live...";

  // Disable copy button initially
  const copyBtn = document.getElementById("copy-customized-prompt-btn");
  copyBtn.classList.add("disabled");
  copyBtn.disabled = true;

  // Build inputs
  const inputsContainer = document.getElementById("customizer-questions-list");
  inputsContainer.innerHTML = "";

  promptObj.customizationQuestions.forEach((q, idx) => {
    const inputGroup = document.createElement("div");
    inputGroup.className = "cust-input-group";
    inputGroup.innerHTML = `
      <label for="cust-q-${idx}">${q.label}</label>
      <input type="text" id="cust-q-${idx}" placeholder="${q.defaultValue}" data-placeholder="${q.placeholder}" autocomplete="off">
    `;

    // Live update preview on keystroke
    inputGroup.querySelector("input").addEventListener("input", () => {
      // Auto-trigger live preview updates
      applyCustomizations(false);
    });

    inputsContainer.appendChild(inputGroup);
  });

  openModal("customize-prompt-modal");
}

// AI Customizer Parser logic
function applyCustomizations(showAlert = true) {
  if (!state.activePrompt) return;

  let promptTemplate = state.activePrompt.originalPrompt;
  const questions = state.activePrompt.customizationQuestions;
  let filledAll = true;

  questions.forEach((q, idx) => {
    const inputElement = document.getElementById(`cust-q-${idx}`);
    if (inputElement) {
      let value = inputElement.value.trim();
      if (!value) {
        value = q.defaultValue; // Fallback to default
        filledAll = false;
      }
      
      // Perform AI simulation: search template for placeholder e.g. {boy_name} and replace it
      // Standard String.replace replaces first match, we use split/join for all occurrences (AllowMultiple is implicitly supported)
      promptTemplate = promptTemplate.split(q.placeholder).join(value);
    }
  });

  state.customizedText = promptTemplate;

  // Show in Live Pre Box
  const outputBox = document.getElementById("customized-prompt-output");
  outputBox.innerText = promptTemplate;

  // Enable copy button
  const copyBtn = document.getElementById("copy-customized-prompt-btn");
  copyBtn.classList.remove("disabled");
  copyBtn.disabled = false;

  if (showAlert) {
    showToast("AI customizer applied modifications! Ready to copy.");
  }
}

// Utility Helpers
function openModal(modalId) {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) overlay.classList.remove("hidden");
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("active");
  }
}

function openPopupModal(modalId) {
  const popup = document.getElementById(modalId);
  if (popup) {
    popup.classList.remove("hidden");
    popup.classList.add("active");
  }
}

function closeAllModals() {
  const overlay = document.getElementById("modal-overlay");
  document.querySelectorAll(".modal, .popup-modal").forEach(m => {
    m.classList.remove("active");
    m.classList.add("hidden");
  });
  if (overlay) overlay.classList.add("hidden");
}

function copyTextToClipboard(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";  // Avoid scrolling to bottom
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast("Prompt copied to clipboard! 🎉");
  } catch (err) {
    showToast("Failed to copy prompt.");
  }
  document.body.removeChild(textarea);
}

// Toast Floating System
function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span>✨</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Fade out
  setTimeout(() => {
    toast.classList.add("toast-fade-out");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}


// ==========================================
// 6. CREATOR / ADMIN DASHBOARD CONTROLLER
// ==========================================
function openAdminDashboard() {
  // Sync views / layouts
  renderAdminStatsTab();
  renderAdminPromptsTab();
  renderAdminSettingsTab();
  renderAdminFeedbackTab();

  // Setup Sidebar tab switching
  const tabsBtns = document.querySelectorAll(".admin-nav-btn");
  tabsBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const tabId = e.currentTarget.getAttribute("data-tab");
      
      tabsBtns.forEach(b => b.classList.remove("active"));
      e.currentTarget.classList.add("active");

      document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.remove("active"));
      document.getElementById(tabId).classList.add("active");
    });
  });

  // Admin Logout
  document.getElementById("admin-logout-btn").addEventListener("click", () => {
    sessionStorage.removeItem("mk_logged_in");
    closeAllModals();
    showToast("Logged out from Creator Portal.");
  });

  // Admin collapsible new prompt form trigger
  const addPromptTrigger = document.getElementById("add-prompt-trigger-btn");
  const addPromptFormContainer = document.getElementById("add-prompt-form-container");
  const cancelFormBtn = document.getElementById("cancel-prompt-form-btn");

  addPromptTrigger.addEventListener("click", () => {
    addPromptFormContainer.classList.toggle("hidden");
    if (!addPromptFormContainer.classList.contains("hidden")) {
      addPromptFormContainer.scrollIntoView({ behavior: "smooth" });
    }
  });

  cancelFormBtn.addEventListener("click", () => {
    addPromptFormContainer.classList.add("hidden");
    resetNewPromptForm();
  });

  // Handle image upload and generate Base64 data URL
  const fileUploadInput = document.getElementById("prompt-image-upload");
  const uploadFilename = document.getElementById("upload-filename-display");
  const uploadPreview = document.getElementById("image-upload-preview");
  let uploadedImageBase64 = "";

  fileUploadInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadFilename.innerText = file.name;
      const reader = new FileReader();
      
      reader.onload = (event) => {
        uploadedImageBase64 = event.target.result;
        uploadPreview.src = uploadedImageBase64;
        uploadPreview.classList.remove("hidden");
      };
      
      reader.readAsDataURL(file);
    }
  });

  // Settings logo image uploader
  const settingsLogoUploadInput = document.getElementById("settings-logo-upload");
  const settingsLogoPreview = document.getElementById("settings-logo-preview");
  let settingsLogoBase64 = state.adminSettings.adminLogo;

  settingsLogoUploadInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        settingsLogoBase64 = event.target.result;
        settingsLogoPreview.src = settingsLogoBase64;
      };
      
      reader.readAsDataURL(file);
    }
  });

  // Handle dynamic Questions Builder inside add prompt form
  const addQuestionBuilderBtn = document.getElementById("add-question-builder-btn");
  const questionsBuilderContainer = document.getElementById("questions-builder-container");
  
  // Track builder indexes
  let builderCount = 0;

  addQuestionBuilderBtn.addEventListener("click", () => {
    if (builderCount >= 5) {
      showToast("Maximum of 5 custom questions reached.");
      return;
    }

    const row = document.createElement("div");
    row.className = "builder-row";
    row.id = `builder-row-${builderCount}`;
    row.innerHTML = `
      <input type="text" class="q-placeholder" placeholder="Placeholder (e.g. {boy_name})" required>
      <input type="text" class="q-label" placeholder="Question label for users" required>
      <input type="text" class="q-default" placeholder="Default word (e.g. Rahul)" required>
      <button type="button" class="remove-builder-btn">&times;</button>
    `;

    row.querySelector(".remove-builder-btn").addEventListener("click", () => {
      row.remove();
      builderCount--;
    });

    questionsBuilderContainer.appendChild(row);
    builderCount++;
  });

  // New Prompt Submission
  const newPromptForm = document.getElementById("new-prompt-form");
  newPromptForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("prompt-title").value;
    const category = document.getElementById("prompt-category").value;
    const tagsInput = document.getElementById("prompt-tags").value;
    const desc = document.getElementById("prompt-desc").value;
    const content = document.getElementById("prompt-content").value;

    if (!uploadedImageBase64) {
      showToast("Please upload a preview image!");
      return;
    }

    // Capture customization questions
    const customizationQuestions = [];
    const rows = questionsBuilderContainer.querySelectorAll(".builder-row");
    
    rows.forEach(r => {
      const placeholder = r.querySelector(".q-placeholder").value.trim();
      const label = r.querySelector(".q-label").value.trim();
      const defaultValue = r.querySelector(".q-default").value.trim();

      if (placeholder && label) {
        customizationQuestions.push({ placeholder, label, defaultValue });
      }
    });

    // Parse comma-separated tags
    const tags = tagsInput.split(",").map(t => t.trim().toLowerCase()).filter(t => t.length > 0);

    const newPrompt = {
      id: "prompt_" + Date.now(),
      title,
      category,
      tags,
      description: desc,
      imageUrl: uploadedImageBase64,
      originalPrompt: content,
      customizationQuestions,
      copies: 0
    };

    // Save to state
    state.addPrompt(newPrompt);
    
    // Refresh UIs
    renderGalleryGrid();
    renderAdminPromptsTab();
    renderAdminStatsTab();

    // Reset Form
    addPromptFormContainer.classList.add("hidden");
    resetNewPromptForm();
    uploadedImageBase64 = "";

    showToast("New prompt uploaded successfully! 💫");
  });

  // Admin settings Form Submission
  const adminSettingsForm = document.getElementById("admin-settings-form");
  adminSettingsForm.addEventListener("submit", (e) => {
    e.preventDefault();

    state.adminSettings.adminName = document.getElementById("settings-admin-name").value;
    state.adminSettings.instaUsername = document.getElementById("settings-insta-username").value;
    state.adminSettings.instaLink = document.getElementById("settings-insta-link").value;
    state.adminSettings.instaFollowers = document.getElementById("settings-insta-followers").value;
    state.adminSettings.adminLogo = settingsLogoBase64;

    const newPass = document.getElementById("settings-admin-password").value.trim();
    if (newPass) {
      localStorage.setItem("mk_admin_password", newPass);
    }

    state.saveAdminSettings();
    updatePublicProfileUI();

    showToast("Creator profile settings updated! ✨");
  });

  // Feedback list clear action
  const clearFeedbacksBtn = document.getElementById("clear-feedbacks-btn");
  clearFeedbacksBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all user feedbacks?")) {
      state.deleteFeedbackAll();
      renderAdminFeedbackTab();
      renderAdminStatsTab();
      showToast("All feedbacks cleared!");
    }
  });

  // Open modal
  openModal("admin-dashboard-modal");
}

// Reset creator form values
function resetNewPromptForm() {
  document.getElementById("new-prompt-form").reset();
  document.getElementById("image-upload-preview").src = "";
  document.getElementById("image-upload-preview").classList.add("hidden");
  document.getElementById("upload-filename-display").innerText = "No file selected";
  document.getElementById("questions-builder-container").innerHTML = "";
  document.getElementById("add-prompt-form-container").classList.add("hidden");
}

// Dashboard Tab 1: Stats Render
function renderAdminStatsTab() {
  document.getElementById("stat-total-visits").innerText = state.visits;
  document.getElementById("stat-total-copies").innerText = state.totalCopies;

  // Calculate Average Rating
  let avgRating = 0;
  if (state.feedbacks.length > 0) {
    const sum = state.feedbacks.reduce((acc, f) => acc + f.rating, 0);
    avgRating = (sum / state.feedbacks.length).toFixed(1);
  }
  document.getElementById("stat-avg-rating").innerText = avgRating;

  // Populate prompt copy tables
  const tbody = document.getElementById("stats-prompts-tbody");
  tbody.innerHTML = "";

  state.prompts.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><img src="${p.imageUrl}" alt="${p.title}" class="table-img"></td>
      <td><strong>${p.title}</strong></td>
      <td><span class="prompt-version-badge">${p.category}</span></td>
      <td class="text-center font-bold">${p.copies || 0}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Dashboard Tab 2: Manage Prompts List Render
function renderAdminPromptsTab() {
  const container = document.getElementById("admin-prompts-list");
  container.innerHTML = "";

  state.prompts.forEach(p => {
    const item = document.createElement("div");
    item.className = "admin-prompt-item";
    item.innerHTML = `
      <div class="admin-prompt-meta">
        <img src="${p.imageUrl}" alt="${p.title}">
        <div class="admin-prompt-meta-info">
          <h5>${p.title}</h5>
          <p>Category: ${p.category} | Copies: ${p.copies || 0}</p>
        </div>
      </div>
      <button class="admin-item-delete-btn" data-id="${p.id}">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        </svg>
      </button>
    `;

    // Item delete event
    item.querySelector(".admin-item-delete-btn").addEventListener("click", (e) => {
      const pId = e.currentTarget.getAttribute("data-id");
      if (confirm(`Are you sure you want to delete prompt "${p.title}"?`)) {
        state.deletePrompt(pId);
        
        // Refresh UIs
        renderGalleryGrid();
        renderAdminPromptsTab();
        renderAdminStatsTab();

        showToast("Prompt post deleted.");
      }
    });

    container.appendChild(item);
  });
}

// Dashboard Tab 3: Settings Render
function renderAdminSettingsTab() {
  // synced during updatePublicProfileUI
}

// Dashboard Tab 4: User Feedbacks Render
function renderAdminFeedbackTab() {
  const container = document.getElementById("admin-feedbacks-list");
  container.innerHTML = "";

  if (state.feedbacks.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">💌</div>
        <h4>No feedbacks yet</h4>
        <p>User comments and star ratings will show up here once submitted.</p>
      </div>
    `;
    return;
  }

  // Show newest feedback first
  const reversedFeedbacks = [...state.feedbacks].reverse();

  reversedFeedbacks.forEach(f => {
    const card = document.createElement("div");
    card.className = "feedback-card";
    const starsHtml = "★".repeat(f.rating) + "☆".repeat(5 - f.rating);
    
    card.innerHTML = `
      <div class="feedback-card-header">
        <div class="feedback-author">
          ${f.name}
          <span>(${f.date})</span>
        </div>
        <div class="feedback-stars">${starsHtml}</div>
      </div>
      <div class="feedback-comment">
        ${f.comment || "<i>No comment written.</i>"}
      </div>
    `;
    container.appendChild(card);
  });
}
