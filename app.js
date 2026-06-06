// ==========================================================================
// Restaurant Menu Database
// ==========================================================================
const menuData = [
  // Signature Combo
  {
    id: "sig-combo",
    name: "Kodikura Pappuchaaru Combo",
    price: 580,
    category: "Combos",
    desc: "Our legendary signature plate: Fluffy white rice served with country-style chicken curry, tangy pappu charu, and fresh curd.",
    isVeg: false,
    spicy: 3,
    isSpecial: true,
    badge: "Signature"
  },
  
  // Meals - Thali
  {
    id: "meal-veg",
    name: "Veg Meals (Thali)",
    price: 350,
    category: "Meals",
    desc: "A rich assortment of traditional Andhra vegetarian dishes, including dal, curries, sambar, rasam, curd, and sweet.",
    isVeg: true,
    spicy: 1,
    isSpecial: false
  },
  {
    id: "meal-nonveg",
    name: "Non-Veg Meals (Thali)",
    price: 699,
    category: "Meals",
    desc: "Traditional Andhra meal served with chicken curry, mutton curry, fry piece, pappu charu, curd, and condiments.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "meal-vegbox",
    name: "Veg Curry Box",
    price: 210,
    category: "Meals",
    desc: "Conveniently packed box with fresh, daily-specials vegetable curries, sambar, and rice.",
    isVeg: true,
    spicy: 1,
    isSpecial: false
  },

  // Main Course - Vegetarian
  {
    id: "veg-pc",
    name: "Pappu Charu",
    price: 150,
    category: "Vegetarian",
    desc: "Tangy and comforting Andhra style slow-simmered lentil soup infused with garlic, tamarind, and curry leaves.",
    isVeg: true,
    spicy: 1,
    isSpecial: false
  },
  {
    id: "veg-kgu",
    name: "Kodi Guddu Ulavacharu (2 Eggs)",
    price: 170,
    category: "Vegetarian",
    desc: "Boiled eggs simmered in thick, nutritious horse gram soup cooked with traditional spices.",
    isVeg: false, // eggs
    spicy: 2,
    isSpecial: false
  },
  {
    id: "veg-rmgv",
    name: "Raagi Mudha With Gutti Vankaya",
    price: 270,
    category: "Vegetarian",
    desc: "Nutritious finger millet ball served with slow-cooked stuffed baby eggplants in a rich peanut-sesame gravy.",
    isVeg: true,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "veg-rm",
    name: "Ragi Mudha",
    price: 150,
    category: "Vegetarian",
    desc: "Classic steamed finger millet ball, packed with nutrients and perfect with any traditional curry.",
    isVeg: true,
    spicy: 0,
    isSpecial: false
  },

  // Main Course - Chicken
  {
    id: "chk-fry",
    name: "Chicken Fry",
    price: 390,
    category: "Chicken",
    desc: "Crispy and spicy pan-fried chicken seasoned with roasted Andhra spices and curry leaves.",
    isVeg: false,
    spicy: 3,
    isSpecial: false
  },
  {
    id: "chk-curry",
    name: "Kodi Kura (Chicken Curry)",
    price: 390,
    category: "Chicken",
    desc: "Authentic, homestyle country chicken curry cooked in an aromatic, spiced coconut-based gravy.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "chk-ulavacharu",
    name: "Ulavacharu Chicken Curry",
    price: 460,
    category: "Chicken",
    desc: "Tender chicken pieces cooked in a luxurious horse gram soup gravy, a coastal Andhra specialty.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "chk-dosakaya",
    name: "Dosakaya Chicken",
    price: 410,
    category: "Chicken",
    desc: "A unique, sour-and-spicy combination of yellow cucumber and tender chicken chunks.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "chk-natukodi-pulusu",
    name: "Natukodi Pulusu",
    price: 480,
    category: "Chicken",
    desc: "Fiery country chicken gravy made with native spices, best enjoyed with Ragi Mudha.",
    isVeg: false,
    spicy: 3,
    isSpecial: true
  },
  {
    id: "chk-natukodi-vepudu",
    name: "Natukodi Vepudu",
    price: 510,
    category: "Chicken",
    desc: "Country chicken stir-fry tossed with hand-pounded spices, green chilies, and fresh coriander.",
    isVeg: false,
    spicy: 3,
    isSpecial: false
  },
  {
    id: "chk-natukodi-gongura",
    name: "Natukodi Gongura",
    price: 530,
    category: "Chicken",
    desc: "Rustic country chicken cooked with tangy, sour sorrel leaves (Gongura) and green chilies.",
    isVeg: false,
    spicy: 3,
    isSpecial: true
  },
  {
    id: "chk-ulavacharu-natukodi",
    name: "Ulavacharu Natukodi Curry",
    price: 540,
    category: "Chicken",
    desc: "Flavorful country chicken simmered in rich horse gram broth with roasted cumin and coriander.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "chk-ghee-roast",
    name: "Chicken Ghee Roast",
    price: 440,
    category: "Chicken",
    desc: "Juicy chicken roasted to perfection in pure ghee with a rich blend of dry red chilies and spices.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "chk-pepper-wings",
    name: "Pepper Wings (8 Pieces)",
    price: 430,
    category: "Chicken",
    desc: "Crispy chicken wings tossed in a spicy, freshly crushed black pepper and garlic seasoning.",
    isVeg: false,
    spicy: 3,
    isSpecial: false
  },

  // Main Course - Mutton
  {
    id: "mut-pulusu",
    name: "Mutton Pulusu",
    price: 530,
    category: "Mutton",
    desc: "Tender goat pieces slow-cooked in a tangy, spiced tamarind gravy with drumsticks and onions.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "mut-dosakaya",
    name: "Dosakaya Mutton",
    price: 530,
    category: "Mutton",
    desc: "Spicy goat curry cooked with yellow cucumber, bringing a delicious tanginess to the gravy.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "mut-ulavacharu",
    name: "Ulavacharu Mutton Curry",
    price: 540,
    category: "Mutton",
    desc: "Succulent mutton slow-simmered in thick, flavorful horse gram gravy with Guntur spices.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "mut-chinta",
    name: "Chinta Chiguru Mutton",
    price: 490,
    category: "Mutton",
    desc: "Rich mutton curry cooked with seasonal tender tamarind leaves, offering a unique sour-spicy bite.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "mut-head",
    name: "Mutton Head Curry",
    price: 470,
    category: "Mutton",
    desc: "A rustic, traditional delicacy of mutton head meat cooked in highly spiced onion-tomato gravy.",
    isVeg: false,
    spicy: 3,
    isSpecial: false
  },

  // Main Course - Seafood & Prawns
  {
    id: "sea-prawns-fry",
    name: "Prawns Fry",
    price: 500,
    category: "Seafood",
    desc: "Freshwater prawns pan-fried with green chilies, curry leaves, and a thick blend of coastal spices.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "sea-prawns-dosakaya",
    name: "Dosakaya Prawns",
    price: 530,
    category: "Seafood",
    desc: "Juicy prawns cooked with sour yellow cucumber in a flavorful home-style coastal gravy.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "sea-prawns-chinta",
    name: "Chinta Chiguru Prawns",
    price: 490,
    category: "Seafood",
    desc: "Fresh prawns tossed with tender, tangy tamarind leaves and Guntur red chili powder.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "sea-peethala",
    name: "Peethala Porutu",
    price: 470,
    category: "Seafood",
    desc: "Traditional Andhra scrambled crab meat cooked with onions, ginger, garlic, and local spices.",
    isVeg: false,
    spicy: 3,
    isSpecial: false
  },
  {
    id: "sea-nethallu",
    name: "Pachi Nethallu Fry",
    price: 470,
    category: "Seafood",
    desc: "Crispy fried fresh anchovies seasoned with salt, turmeric, and local red chili powder.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "sea-godari-fish",
    name: "Godari Fish Roast (Medium)",
    price: 410,
    category: "Seafood",
    desc: "Spiced fish steak from the Godavari river, roasted on a griddle with curry leaves and green chilies.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },
  {
    id: "sea-bochhe-fish",
    name: "Bochhe Fish Pulusu (2 Pieces)",
    price: 540,
    category: "Seafood",
    desc: "Famous Rohu fish cooked in a tangy tamarind gravy with raw mango slices and green chilies.",
    isVeg: false,
    spicy: 3,
    isSpecial: true
  },

  // Combos
  {
    id: "combo-rice-chk",
    name: "White Rice With Chicken Fry",
    price: 449,
    category: "Combos",
    desc: "Steamed rice served with our signature dry chicken fry, rasam, and curd.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "combo-rice-mut",
    name: "White Rice With Mutton Curry",
    price: 629,
    category: "Combos",
    desc: "Piping hot rice paired with tender goat curry, cooked in traditional spices, served with curd.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "combo-rice-prawns",
    name: "White Rice With Prawns Fry",
    price: 599,
    category: "Combos",
    desc: "Steamed rice served with spicy pan-fried prawns, charu, and curd.",
    isVeg: false,
    spicy: 2,
    isSpecial: false
  },
  {
    id: "combo-rice-natukodi",
    name: "White Rice With Natu Kodi Vepudu",
    price: 599,
    category: "Combos",
    desc: "White rice served with spicy country chicken fry and rich gravy, a rustic delight.",
    isVeg: false,
    spicy: 3,
    isSpecial: false
  },
  {
    id: "combo-rice-mhead",
    name: "White Rice With Mutton Head Curry",
    price: 590,
    category: "Combos",
    desc: "A hearty combination of white rice served with rustic goat head curry.",
    isVeg: false,
    spicy: 3,
    isSpecial: false
  },

  // Extra Specials (Ragi Mudha Combos in Specials section of prompt)
  {
    id: "spec-rm-natukodi",
    name: "Ragi Mudha With Natu Kodi Pulusu",
    price: 620,
    category: "Combos",
    desc: "Rich, iron-packed ragi millet ball paired with spicy, country chicken thin curry, an Andhra classic.",
    isVeg: false,
    spicy: 3,
    isSpecial: true
  },
  {
    id: "spec-rm-mutton",
    name: "Ragi Mudha With Mutton Pulusu",
    price: 620,
    category: "Combos",
    desc: "Steamed finger millet ball served alongside tangy and rich goat meat thin gravy.",
    isVeg: false,
    spicy: 2,
    isSpecial: true
  },

  // Plain Rice
  {
    id: "rice-500",
    name: "White Rice (500 ML)",
    price: 60,
    category: "Plain Rice",
    desc: "Portion of premium steamed Sona Masuri white rice, perfect companion for any curry.",
    isVeg: true,
    spicy: 0,
    isSpecial: false
  },
  {
    id: "rice-1200",
    name: "White Rice (1200 ML)",
    price: 120,
    category: "Plain Rice",
    desc: "Family size sharing pack of steamed white rice.",
    isVeg: true,
    spicy: 0,
    isSpecial: false
  }
];

// Categories configuration
const categories = ["All", "Combos", "Meals", "Chicken", "Mutton", "Seafood", "Vegetarian", "Plain Rice"];

// State Management
let currentCategory = "All";
let searchQuery = "";
let plateItems = [];
let currentCarouselIndex = 0;

// Load Plate from LocalStorage if exists
if (localStorage.getItem("kpp_plate")) {
  try {
    plateItems = JSON.parse(localStorage.getItem("kpp_plate"));
  } catch (e) {
    plateItems = [];
  }
}

// ==========================================================================
// DOM Elements
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Setup elements
  const tabsContainer = document.getElementById("menu-category-tabs");
  const menuGrid = document.getElementById("menu-items-grid");
  const searchInput = document.getElementById("menu-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const noResultsMsg = document.getElementById("no-menu-results");
  
  // Sidebar elements
  const viewPlateBtn = document.getElementById("view-plate-btn");
  const closePlateSidebar = document.getElementById("close-plate-sidebar");
  const plateSidebarPanel = document.getElementById("plate-sidebar-panel");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const plateItemsList = document.getElementById("plate-items-list");
  const plateTotalPrice = document.getElementById("plate-total-price");
  const plateCountBadge = document.getElementById("plate-count-badge");
  const clearPlateBtn = document.getElementById("clear-plate-btn");
  const simulateOrderBtn = document.getElementById("simulate-order-btn");
  
  // Carousel elements
  const specialsTrack = document.getElementById("specials-carousel-track");
  const prevSpecialBtn = document.getElementById("prev-special-btn");
  const nextSpecialBtn = document.getElementById("next-special-btn");
  
  // Reservation Form Elements
  const reservationForm = document.getElementById("table-reservation-form");
  const resModal = document.getElementById("reservation-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const resModalDetails = document.getElementById("reservation-modal-details");
  
  // Header state
  const mainHeader = document.getElementById("main-header");
  
  // Mobile nav elements
  const mobileMenuToggleBtn = document.getElementById("mobile-menu-toggle-btn");
  const mobileDrawerMenu = document.getElementById("mobile-drawer-menu");
  const mobileDrawerCloseBtn = document.getElementById("mobile-drawer-close-btn");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  // Initialize Icons
  lucide.createIcons();

  // ==========================================================================
  // Header Scroll Effect
  // ==========================================================================
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      mainHeader.classList.add("scrolled");
    } else {
      mainHeader.classList.remove("scrolled");
    }
  });

  // ==========================================================================
  // Mobile Nav Drawer Logic
  // ==========================================================================
  const toggleMobileDrawer = (open) => {
    if (open) {
      mobileDrawerMenu.classList.add("open");
      sidebarBackdrop.classList.add("visible");
      document.body.classList.add("sidebar-open");
    } else {
      mobileDrawerMenu.classList.remove("open");
      if (!plateSidebarPanel.classList.contains("open")) {
        sidebarBackdrop.classList.remove("visible");
        document.body.classList.remove("sidebar-open");
      }
    }
  };

  mobileMenuToggleBtn.addEventListener("click", () => toggleMobileDrawer(true));
  mobileDrawerCloseBtn.addEventListener("click", () => toggleMobileDrawer(false));
  drawerLinks.forEach(link => {
    link.addEventListener("click", () => toggleMobileDrawer(false));
  });

  // ==========================================================================
  // Live Operating Status Widget
  // ==========================================================================
  const checkRestaurantStatus = () => {
    // Current Local Time
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const timeValue = currentHour * 60 + currentMinute;
    
    // Operating hours: 12:00 PM (720 min) to 4:30 PM (990 min)
    const openTime = 12 * 60; // 12:00 PM
    const closeTime = 16 * 60 + 30; // 4:30 PM
    
    const isOpen = timeValue >= openTime && timeValue < closeTime;
    
    // DOM Status Cards
    const headerStatus = document.getElementById("live-status-header");
    const statusDotHeader = document.querySelector(".hero-badge .pulse-icon");
    
    const statusDotCard = document.getElementById("live-status-dot");
    const statusTitleCard = document.getElementById("live-status-title");
    const statusDescCard = document.getElementById("live-status-desc");
    const statusCardBox = document.getElementById("restaurant-status-card");
    
    if (isOpen) {
      headerStatus.textContent = "Open Now (12:00 PM - 4:30 PM)";
      if (statusDotHeader) statusDotHeader.classList.remove("closed");
      
      if (statusDotCard) statusDotCard.classList.remove("closed");
      if (statusTitleCard) statusTitleCard.textContent = "We Are Currently Open!";
      if (statusDescCard) statusDescCard.textContent = "Visit us in Tadepalle or place a virtual order. We are serving piping hot meals.";
      if (statusCardBox) {
        statusCardBox.style.borderColor = "var(--success)";
        statusCardBox.style.background = "rgba(58, 181, 74, 0.05)";
      }
    } else {
      headerStatus.textContent = "Closed • Opens Daily at 12:00 PM";
      if (statusDotHeader) statusDotHeader.classList.add("closed");
      
      if (statusDotCard) statusDotCard.classList.add("closed");
      if (statusTitleCard) statusTitleCard.textContent = "We Are Currently Closed";
      if (statusDescCard) statusDescCard.textContent = "Opening Hours: 12:00 PM – 4:30 PM Daily. Reserve a table below for your next meal!";
      if (statusCardBox) {
        statusCardBox.style.borderColor = "var(--border-glass)";
        statusCardBox.style.background = "rgba(22, 22, 20, 0.8)";
      }
    }
  };

  // Run initial status check and update every minute
  checkRestaurantStatus();
  setInterval(checkRestaurantStatus, 60000);

  // ==========================================================================
  // Sidebar Panel (Plate Builder) Logic
  // ==========================================================================
  const togglePlateSidebar = (open) => {
    if (open) {
      plateSidebarPanel.classList.add("open");
      sidebarBackdrop.classList.add("visible");
      document.body.classList.add("sidebar-open");
      renderPlateItems();
    } else {
      plateSidebarPanel.classList.remove("open");
      if (!mobileDrawerMenu.classList.contains("open")) {
        sidebarBackdrop.classList.remove("visible");
        document.body.classList.remove("sidebar-open");
      }
    }
  };

  viewPlateBtn.addEventListener("click", () => togglePlateSidebar(true));
  closePlateSidebar.addEventListener("click", () => togglePlateSidebar(false));
  sidebarBackdrop.addEventListener("click", () => {
    togglePlateSidebar(false);
    toggleMobileDrawer(false);
  });

  const renderPlateItems = () => {
    if (plateItems.length === 0) {
      plateItemsList.innerHTML = `
        <div class="sidebar-empty-state">
          <i data-lucide="cooking-pot"></i>
          <h3>Your plate is empty</h3>
          <p>Browse the menu and add dishes to build your perfect Andhra meal combo.</p>
        </div>
      `;
      plateTotalPrice.textContent = "₹0";
      plateCountBadge.textContent = "0";
      lucide.createIcons();
      return;
    }
    
    let total = 0;
    let count = 0;
    
    plateItemsList.innerHTML = plateItems.map(item => {
      total += item.price * item.quantity;
      count += item.quantity;
      
      return `
        <div class="plate-item-row" data-id="${item.id}">
          <div class="plate-item-info">
            <span class="plate-item-name">${item.name}</span>
            <span class="plate-item-qty">Qty: ${item.quantity} × ₹${item.price}</span>
          </div>
          <div class="plate-item-price-col">
            <span class="plate-item-price">₹${item.price * item.quantity}</span>
            <button class="remove-item-btn" onclick="removeFromPlate('${item.id}')" aria-label="Remove item">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </div>
      `;
    }).join("");
    
    plateTotalPrice.textContent = `₹${total}`;
    plateCountBadge.textContent = count;
    lucide.createIcons();
  };

  // Expose function globally for click handlers
  window.removeFromPlate = (id) => {
    plateItems = plateItems.filter(item => item.id !== id);
    localStorage.setItem("kpp_plate", JSON.stringify(plateItems));
    renderPlateItems();
    updateMenuAddButtons();
  };

  // Add to plate function
  window.addToPlate = (id) => {
    const item = menuData.find(m => m.id === id);
    if (!item) return;
    
    const existing = plateItems.find(p => p.id === id);
    if (existing) {
      existing.quantity += 1;
    } else {
      plateItems.push({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1
      });
    }
    
    localStorage.setItem("kpp_plate", JSON.stringify(plateItems));
    renderPlateItems();
    updateMenuAddButtons();
    
    // Quick micro-animation feedback
    const badge = document.getElementById("plate-count-badge");
    badge.classList.add("pulse");
    setTimeout(() => badge.classList.remove("pulse"), 500);
  };

  const updateMenuAddButtons = () => {
    const buttons = document.querySelectorAll(".add-to-plate-btn");
    buttons.forEach(btn => {
      const id = btn.getAttribute("data-id");
      const inPlate = plateItems.find(p => p.id === id);
      if (inPlate) {
        btn.innerHTML = `<i data-lucide="check"></i> Added (${inPlate.quantity})`;
        btn.style.borderColor = "var(--accent-gold)";
        btn.style.color = "var(--accent-gold)";
      } else {
        btn.innerHTML = `<i data-lucide="plus"></i> Add to Plate`;
        btn.style.borderColor = "var(--border-glass)";
        btn.style.color = "var(--text-secondary)";
      }
    });
    lucide.createIcons();
  };

  clearPlateBtn.addEventListener("click", () => {
    plateItems = [];
    localStorage.removeItem("kpp_plate");
    renderPlateItems();
    updateMenuAddButtons();
  });

  simulateOrderBtn.addEventListener("click", () => {
    if (plateItems.length === 0) return;
    
    let text = "Hello Kodikura Pappuchaaru Restaurant! I would like to place an order:\n\n";
    let total = 0;
    plateItems.forEach(item => {
      text += `• ${item.name} (${item.quantity}x) - ₹${item.price * item.quantity}\n`;
      total += item.price * item.quantity;
    });
    text += `\nTotal Value: ₹${total}\n`;
    text += `Request type: Takeaway / Inquiry\n`;
    text += `Submitted via website builder.`;
    
    const whatsappUrl = `https://wa.me/919542364236?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  });

  // Initial plate rendering count update
  renderPlateItems();

  // ==========================================================================
  // Specials Carousel Logic
  // ==========================================================================
  const renderSpecialsCarousel = () => {
    const specials = menuData.filter(item => item.isSpecial);
    
    specialsTrack.innerHTML = specials.map(item => {
      // Map spice levels to icons
      const spiceIcons = Array(item.spicy).fill('<i data-lucide="flame" style="color: var(--accent-orange); display: inline-block; width: 14px; height: 14px; margin-right: 2px;"></i>').join('');
      
      return `
        <div class="special-card">
          <div class="special-badge">Today's Special</div>
          <div class="special-info">
            <div class="special-header">
              <h3 class="special-title">${item.name}</h3>
              <span class="special-price">₹${item.price}</span>
            </div>
            <p class="special-desc">${item.desc}</p>
            <div class="special-footer">
              <div class="tag-list">
                <span class="tag ${item.isVeg ? 'veg' : 'non-veg'}">${item.isVeg ? 'Veg' : 'Non-Veg'}</span>
                ${item.spicy > 0 ? `<span class="spice-level">${spiceIcons}</span>` : ''}
              </div>
              <button class="add-special-btn" onclick="addToPlate('${item.id}')" aria-label="Add special to plate">
                <i data-lucide="plus"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
    
    updateCarouselPosition();
    lucide.createIcons();
  };

  const updateCarouselPosition = () => {
    const card = specialsTrack.querySelector(".special-card");
    if (!card) return;
    
    const cardWidth = card.offsetWidth + 20; // width + gap
    specialsTrack.style.transform = `translateX(-${currentCarouselIndex * cardWidth}px)`;
    
    // Disable/Enable buttons
    const specialsCount = menuData.filter(item => item.isSpecial).length;
    let visibleCards = 3;
    if (window.innerWidth <= 768) visibleCards = 2;
    if (window.innerWidth <= 480) visibleCards = 1;
    
    prevSpecialBtn.disabled = currentCarouselIndex === 0;
    nextSpecialBtn.disabled = currentCarouselIndex >= (specialsCount - visibleCards);
  };

  prevSpecialBtn.addEventListener("click", () => {
    if (currentCarouselIndex > 0) {
      currentCarouselIndex--;
      updateCarouselPosition();
    }
  });

  nextSpecialBtn.addEventListener("click", () => {
    const specialsCount = menuData.filter(item => item.isSpecial).length;
    let visibleCards = 3;
    if (window.innerWidth <= 768) visibleCards = 2;
    if (window.innerWidth <= 480) visibleCards = 1;
    
    if (currentCarouselIndex < (specialsCount - visibleCards)) {
      currentCarouselIndex++;
      updateCarouselPosition();
    }
  });

  // Handle carousel resize responsiveness
  window.addEventListener("resize", () => {
    currentCarouselIndex = 0;
    updateCarouselPosition();
  });

  renderSpecialsCarousel();

  // ==========================================================================
  // Filter & Search Menu Logic
  // ==========================================================================
  const renderCategoriesTabs = () => {
    tabsContainer.innerHTML = categories.map(cat => {
      const activeClass = cat === currentCategory ? "active" : "";
      return `
        <button class="tab-btn ${activeClass}" data-category="${cat}">
          ${cat === "All" ? "Full Menu" : cat}
        </button>
      `;
    }).join("");
    
    // Add click listeners to tabs
    const tabButtons = tabsContainer.querySelectorAll(".tab-btn");
    tabButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        tabButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.getAttribute("data-category");
        filterMenu();
      });
    });
  };

  const renderMenuItems = (items) => {
    if (items.length === 0) {
      menuGrid.classList.add("hidden");
      noResultsMsg.classList.remove("hidden");
      return;
    }
    
    noResultsMsg.classList.add("hidden");
    menuGrid.classList.remove("hidden");
    
    menuGrid.innerHTML = items.map(item => {
      const spiceIcons = Array(item.spicy).fill('<i data-lucide="flame" style="color: var(--accent-orange); display: inline-block; width: 12px; height: 12px; margin-right: 1px;"></i>').join('');
      const inPlate = plateItems.find(p => p.id === item.id);
      const btnText = inPlate ? `<i data-lucide="check"></i> Added (${inPlate.quantity})` : `<i data-lucide="plus"></i> Add to Plate`;
      const btnStyle = inPlate ? 'style="border-color: var(--accent-gold); color: var(--accent-gold);"' : '';
      
      return `
        <div class="menu-item-card" data-category="${item.category}">
          <div class="item-content">
            <div class="item-header">
              <h3 class="item-title">
                <span class="tag ${item.isVeg ? 'veg' : 'non-veg'}" style="padding: 2px 6px; font-size: 0.65rem; border-radius: 3px;">${item.isVeg ? 'V' : 'NV'}</span>
                ${item.name}
              </h3>
              <span class="item-price">₹${item.price}</span>
            </div>
            <p class="item-desc">${item.desc}</p>
            <div class="item-actions">
              <div class="tag-list">
                ${item.spicy > 0 ? `<span class="spice-level">${spiceIcons}</span>` : ''}
                ${item.isSpecial ? '<span class="tag veg" style="background: rgba(229, 169, 59, 0.1); color: var(--accent-gold); border-color: rgba(229, 169, 59, 0.2)">Special</span>' : ''}
              </div>
              <button class="add-to-plate-btn" data-id="${item.id}" onclick="addToPlate('${item.id}')" ${btnStyle}>
                ${btnText}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
    lucide.createIcons();
  };

  const filterMenu = () => {
    let filtered = menuData;
    
    // Category Filter
    if (currentCategory !== "All") {
      filtered = filtered.filter(item => item.category === currentCategory);
    }
    
    // Search Query Filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query)
      );
    }
    
    renderMenuItems(filtered);
  };

  // Input events
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (searchQuery.length > 0) {
      clearSearchBtn.style.display = "block";
    } else {
      clearSearchBtn.style.display = "none";
    }
    filterMenu();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.style.display = "none";
    filterMenu();
  });

  renderCategoriesTabs();
  filterMenu();

  // ==========================================================================
  // Reservation Form Handler
  // ==========================================================================
  // Set minimum date picker to today
  const resDateInput = document.getElementById("res-date");
  if (resDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    resDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Get fields
    const nameField = document.getElementById("res-name");
    const phoneField = document.getElementById("res-phone");
    const guestsField = document.getElementById("res-guests");
    const dateField = document.getElementById("res-date");
    const timeField = document.getElementById("res-time");
    
    // Validate Name
    if (nameField.value.trim() === "") {
      nameField.closest(".form-group").classList.add("has-error");
      isValid = false;
    } else {
      nameField.closest(".form-group").classList.remove("has-error");
    }
    
    // Validate Phone (10-digit number)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneField.value.trim())) {
      phoneField.closest(".form-group").classList.add("has-error");
      isValid = false;
    } else {
      phoneField.closest(".form-group").classList.remove("has-error");
    }
    
    // Validate Guests
    if (guestsField.value === "") {
      guestsField.closest(".form-group").classList.add("has-error");
      isValid = false;
    } else {
      guestsField.closest(".form-group").classList.remove("has-error");
    }
    
    // Validate Date
    if (dateField.value === "") {
      dateField.closest(".form-group").classList.add("has-error");
      isValid = false;
    } else {
      dateField.closest(".form-group").classList.remove("has-error");
    }
    
    // Validate Time
    if (timeField.value === "") {
      timeField.closest(".form-group").classList.add("has-error");
      isValid = false;
    } else {
      timeField.closest(".form-group").classList.remove("has-error");
    }
    
    if (isValid) {
      // Simulate submission success
      resModalDetails.innerHTML = `
        Thank you <strong>${nameField.value}</strong>! We have received your request for a table of <strong>${guestsField.value}</strong> on <strong>${dateField.value}</strong> at <strong>${timeField.value} PM</strong>.<br><br>
        A confirmation SMS/WhatsApp message has been sent to <strong>${phoneField.value}</strong>.
      `;
      resModal.classList.add("open");
      reservationForm.reset();
    }
  });

  closeModalBtn.addEventListener("click", () => {
    resModal.classList.remove("open");
  });
});
