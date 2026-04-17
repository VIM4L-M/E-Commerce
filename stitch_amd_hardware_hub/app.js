const PRODUCTS = [
  {
    id: "ryzen-9-7950x3d",
    name: "Ryzen 9 7950X3D",
    category: "cpu",
    price: 699,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCUbfzh6vIx-ALkwWnSrsAb0-J4wVCnvnRX5uJRQG_Cg5RQ4HNJyuDCePwn1zxQys06dcFm_Q_z4GRZx2Ns7JlUoIOUqMhgNeNzjIywM07v9vIydc-2QGKK_4EMCm0ez7jvlnc8XEyn5HenvdT_xPOjm1Ikh8u1OmlhXZEHfp0qBy9JKHK-Ec7fEWJEsSHF04AP3WVxkNalsPsgGkMQW9OAgMcjT2ZtwdMD9T9DtM3AQ5BxuaH-kUeytzMt5KrUtFsMoLlKiH9HlY",
    alt: "AMD Ryzen 9 processor retail packaging",
    summary: "16 cores, 32 threads, 3D V-Cache for high-frame-rate gaming.",
    specs: ["Cores: 16", "Threads: 32", "Boost Clock: 5.7 GHz", "Socket: AM5", "Cache: 144MB", "TDP: 120W"]
  },
  {
    id: "ryzen-7-7800x3d",
    name: "Ryzen 7 7800X3D",
    category: "cpu",
    price: 449,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAU22o0mcB9jUgvVrj4-CYzPFgb4gKKMCyUGwOyKeagT9eNxtNwLFOUmrtmuYNjot0sSROT5sYgd5Fa4kt679mFRxInSjmq9LotOuvOiGOovnNhJPoMy1A3xlbJwqAhhQQCMVEyv_ppCLwu4KznZJK55yqe0T6bi8XHDZJURr6MWsc3UPgpKY0ZKlncllHuPSI6YfGQ_PKH95M90Xp2vIei_n4cgifTD-556wcjqnju6H_wE_lNxESdw8tH5qx2GG7xrJXyo3ukwd0",
    alt: "Ryzen 7 CPU die macro shot",
    summary: "Efficient gaming and creator CPU with outstanding cache behavior.",
    specs: ["Cores: 8", "Threads: 16", "Boost Clock: 5.0 GHz", "Socket: AM5", "Cache: 104MB", "TDP: 120W"]
  },
  {
    id: "radeon-rx-7900-xtx",
    name: "Radeon RX 7900 XTX",
    category: "gpu",
    price: 999,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUE4SuiCgdMp1PQR-Zs_X8M4VKjZShwMjgbJZCnaFLQ6GYRvIxCupfPrjtRpwwIHh7-F_O5PiXVxwRdXVDb6brSM5tlM3m61APpxPsRohUrSNMpHrVpqdmqXg4i6KiAw0_NcII6XOeY3oCG8S0CEPD7p4WdhbR7T90gU-1MZSvGNMwPrU_e2IgwxVBf2gZkubAl6wufBExbVipaQ5DaZsvI04d0jG-JV2vm4WCZ5uu6DafGC5-KEQLbZGGuq3rUTy8l91YSZ_rAoc",
    alt: "Radeon graphics card with triple fan cooler",
    summary: "24GB VRAM and high memory bandwidth for gaming and rendering.",
    specs: ["VRAM: 24GB GDDR6", "Boost: 2.5 GHz", "Bus: 384-bit", "Power: 355W", "Display: HDMI 2.1 / DP 2.1", "Ray Tracing: Gen 2"]
  },
  {
    id: "crosshair-x670e",
    name: "ROG Crosshair X670E",
    category: "motherboard",
    price: 499,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcxJPmwiVQ5ol9RNWSt9qQ1i-ewQIGxnMirqYlBMcELUcdoyH15tbGFjWNBGhkyOXxjWUXooReYSR5aCrDFuo4FldT368-RGB2UI-XPpC0fHoGC_q44p0NjoMQl6TNQUrk2WtA_hPh-8gtU-XI09bfOZW-qZCXaQ7M-Hr704hcc_PDrokTphvvdlygnXfpRT-zOS-ez3Q5xUnHk-g-ayMyNp7tqTB2wLbYY4z17BsFM7srs3BhbOLg9EliGgg3iv0M_jru2oBSy7A",
    alt: "AM5 motherboard with heavy heatsink design",
    summary: "Premium AM5 motherboard with PCIe 5.0 and strong power delivery.",
    specs: ["Socket: AM5", "Chipset: X670E", "Memory: DDR5", "LAN: 2.5GbE", "Wi-Fi: 6E", "M.2: PCIe 5.0"]
  },
  {
    id: "ddr5-64gb-kit",
    name: "DDR5 64GB Kit",
    category: "memory",
    price: 249,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5gecUT9i2Bcv0tHHrj91E38GqBP2jOg1uPecYMAk6NcjMpColMSO64WJofC2poFNhm7aUE4nQq90aGRlkqrzkwVgpUcR0JDugGaiGGUWe-9abnAnOfNAMrYAD6n35SueHLzey5gKWah609VGdgb3HuFIPliIUbIDLz_fXdyxRajd4d8HkKxh3vdB1GEjIIqDpm0pZKN18McSxjxMmnxkvdtfnZA8UJpQWNV9lh56iXePS7cvkUHS-OUQDkYKq3P2KS7CWpK1cDdc",
    alt: "High speed DDR5 memory module with RGB lighting",
    summary: "Dual-channel high-speed memory kit tuned for AM5 platforms.",
    specs: ["Capacity: 64GB", "Speed: 6000 MT/s", "Type: DDR5", "Latency: CL30", "Profile: EXPO", "Voltage: 1.35V"]
  },
  {
    id: "gen5-2tb-nvme",
    name: "Gen5 2TB NVMe",
    category: "storage",
    price: 189,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4Xo_uB8ewPcxf0Mio2syFb0e4b0riSzD5gI4BNTiwHrIhWrV8V18rBQ9-c1G-hd9ATQTH7YMXYRSP9U79ltQe8ItBy1PouvyOI7piiy1obJeQGo3PqpJWqorTsgzWdeHtVYLwFlOoLIPk09k0IXyAl7qrtcLSO2382tiXhxIR2HIHltFRvfPZykSyr5oPMxTyjw9VuwsHhkpB1CBz5s8pRI-Knmt406eK7UbtP5oWpGCsj45BPxAkWWmMcn-Q-VdBXntSEQSXYu8",
    alt: "NVMe SSD drive with black heatsink",
    summary: "Fast PCIe Gen5 storage for game libraries and project files.",
    specs: ["Capacity: 2TB", "Interface: PCIe 5.0", "Read: 12,000 MB/s", "Write: 11,000 MB/s", "Form: M.2 2280", "Endurance: 1400 TBW"]
  },
  {
    id: "zephyrus-g14",
    name: "Zephyrus G14",
    category: "laptop",
    price: 1599,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcOJ5SH8S_0dgQXdctesAQyLlVYLbQmRsOSgerK8YUCrYK6yBvoRcdnpbDOooHMCNuzUVoIihYCb3f9NHjgkiKXt0oXWrYNqVZUrPMaMrhVYWUnCXQsNUhOO4YA2cT6GuCQ0DdUH0Sb7pcbyppnVBsySIas9W1WwR6jYeUrDhuSceQBmiI56txRvb2g1UnvFtXmk8IQxCyTSDfO7ww3nSR-SkG_NMsn2NRDlbSqmsl95wPFNpDw8L5_u4onhf8Icfc0pbg7VS-FH8",
    alt: "Compact gaming laptop with red keyboard lighting",
    summary: "Ryzen-powered 14-inch laptop for mobile gaming and productivity.",
    specs: ["Display: 14-inch 120Hz", "CPU: Ryzen 9", "GPU: RTX 4070", "Memory: 32GB DDR5", "Storage: 1TB NVMe", "Weight: 1.7kg"]
  },
  {
    id: "b650-aorus-elite-ax",
    name: "B650 Aorus Elite AX",
    category: "motherboard",
    price: 269,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOizSH-JCt-MUbYR-g8b4fZ7Bk_oRmo4MQdrCFdgKgX7VoZ9LyEvrO0QrVb1XND-a_1_J7n1XM97C0YWUbB-hMIaJcT3XYB1KVxPz4OBSGLgKvY__NsuE53FlT_xBgD55baBWYeYXfmD0aoevZaRjfyG9eE9dvPbaTqt2D4FgN8l_puU61j5Me19U-hS3uAMrWb_zJ56UE3wPeRJIUNO81Ufws1a7DB1li2vMvr2aYb0z1AF2Iv5UcaUePCmpSy7FxYX6z6LEgbjU",
    alt: "B650 motherboard with armored heatsinks and dark PCB",
    summary: "Balanced AM5 motherboard with Wi-Fi and strong VRM cooling.",
    specs: ["Socket: AM5", "Chipset: B650", "Memory: DDR5", "LAN: 2.5GbE", "Wi-Fi: 6", "M.2: PCIe 4.0"]
  },
  {
    id: "radeon-rx-7800-xt",
    name: "Radeon RX 7800 XT",
    category: "gpu",
    price: 549,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUE4SuiCgdMp1PQR-Zs_X8M4VKjZShwMjgbJZCnaFLQ6GYRvIxCupfPrjtRpwwIHh7-F_O5PiXVxwRdXVDb6brSM5tlM3m61APpxPsRohUrSNMpHrVpqdmqXg4i6KiAw0_NcII6XOeY3oCG8S0CEPD7p4WdhbR7T90gU-1MZSvGNMwPrU_e2IgwxVBf2gZkubAl6wufBExbVipaQ5DaZsvI04d0jG-JV2vm4WCZ5uu6DafGC5-KEQLbZGGuq3rUTy8l91YSZ_rAoc",
    alt: "Radeon RX 7800 XT graphics card with dual fan design",
    summary: "High-value GPU for smooth 1440p ultra and ray-traced gaming.",
    specs: ["VRAM: 16GB GDDR6", "Boost: 2.4 GHz", "Bus: 256-bit", "Power: 263W", "Display: HDMI 2.1 / DP 2.1", "Ray Tracing: Gen 2"]
  },
  {
    id: "ddr5-32gb-kit",
    name: "DDR5 32GB Kit",
    category: "memory",
    price: 139,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5gecUT9i2Bcv0tHHrj91E38GqBP2jOg1uPecYMAk6NcjMpColMSO64WJofC2poFNhm7aUE4nQq90aGRlkqrzkwVgpUcR0JDugGaiGGUWe-9abnAnOfNAMrYAD6n35SueHLzey5gKWah609VGdgb3HuFIPliIUbIDLz_fXdyxRajd4d8HkKxh3vdB1GEjIIqDpm0pZKN18McSxjxMmnxkvdtfnZA8UJpQWNV9lh56iXePS7cvkUHS-OUQDkYKq3P2KS7CWpK1cDdc",
    alt: "Performance DDR5 memory sticks in matte black finish",
    summary: "Optimized dual-channel memory kit for gaming and streaming.",
    specs: ["Capacity: 32GB", "Speed: 6000 MT/s", "Type: DDR5", "Latency: CL32", "Profile: EXPO", "Voltage: 1.3V"]
  },
  {
    id: "gen4-4tb-nvme",
    name: "Gen4 4TB NVMe",
    category: "storage",
    price: 279,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4Xo_uB8ewPcxf0Mio2syFb0e4b0riSzD5gI4BNTiwHrIhWrV8V18rBQ9-c1G-hd9ATQTH7YMXYRSP9U79ltQe8ItBy1PouvyOI7piiy1obJeQGo3PqpJWqorTsgzWdeHtVYLwFlOoLIPk09k0IXyAl7qrtcLSO2382tiXhxIR2HIHltFRvfPZykSyr5oPMxTyjw9VuwsHhkpB1CBz5s8pRI-Knmt406eK7UbtP5oWpGCsj45BPxAkWWmMcn-Q-VdBXntSEQSXYu8",
    alt: "High-capacity NVMe SSD with slim thermal shield",
    summary: "Large-capacity PCIe Gen4 drive for games, assets, and archives.",
    specs: ["Capacity: 4TB", "Interface: PCIe 4.0", "Read: 7,400 MB/s", "Write: 6,800 MB/s", "Form: M.2 2280", "Endurance: 2400 TBW"]
  }
];

const CART_KEY = "precision_cart_v1";

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function getCart() {
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  cart[productId] = (cart[productId] || 0) + 1;
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  if (qty <= 0) {
    delete cart[productId];
  } else {
    cart[productId] = qty;
  }
  saveCart(cart);
}

function findProductById(productId) {
  return PRODUCTS.find((product) => product.id === productId);
}

function readQueryParams() {
  return new URLSearchParams(window.location.search);
}

function buildProductCard(product) {
  return `
    <article class="card reveal" data-name="${product.name.toLowerCase()}" data-summary="${product.summary.toLowerCase()}" data-category="${product.category}">
      <img src="${product.image}" alt="${product.alt}">
      <div class="card-body">
        <h3>${product.name}</h3>
        <p class="muted">${product.summary}</p>
        <p class="price">${formatPrice(product.price)}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="product.html?id=${product.id}" aria-label="View details for ${product.name}">View Details</a>
          <button class="btn btn-ghost add-btn" data-add-id="${product.id}" aria-label="Add ${product.name} to cart">Add To Cart</button>
        </div>
      </div>
    </article>
  `;
}

function initProductsPage() {
  const catalog = document.getElementById("catalogGrid");
  const searchInput = document.getElementById("catalogSearchInput");
  const searchButton = document.getElementById("catalogSearchBtn");
  const clearButton = document.getElementById("catalogClearBtn");
  const resultText = document.getElementById("catalogResultText");
  const chipFilters = Array.from(document.querySelectorAll("[data-category-filter]"));
  const params = readQueryParams();
  const queryFromUrl = (params.get("q") || "").trim().toLowerCase();
  const categoryFromUrl = (params.get("c") || "all").trim().toLowerCase();
  let activeCategory = categoryFromUrl;

  if (!catalog || !searchInput || !searchButton || !clearButton || !resultText) {
    return;
  }

  catalog.innerHTML = PRODUCTS.map(buildProductCard).join("");
  if (queryFromUrl) {
    searchInput.value = queryFromUrl;
  }

  function setActiveChip(category) {
    chipFilters.forEach((chip) => {
      if (!(chip instanceof HTMLElement)) {
        return;
      }

      const isActive = chip.getAttribute("data-category-filter") === category;
      chip.classList.toggle("active", isActive);
      chip.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function applySearch() {
    const query = searchInput.value.trim().toLowerCase();
    const cards = Array.from(catalog.querySelectorAll(".card"));
    let count = 0;

    cards.forEach((card) => {
      const targetText = `${card.getAttribute("data-name")} ${card.getAttribute("data-summary")} ${card.getAttribute("data-category")}`;
      const cardCategory = card.getAttribute("data-category");
      const matchesCategory = activeCategory === "all" || cardCategory === activeCategory;
      const matchesText = !query || targetText.includes(query);
      const match = matchesCategory && matchesText;
      card.style.display = match ? "block" : "none";
      if (match) {
        count += 1;
      }
    });

    const searchPart = query ? ` for "${query}"` : "";
    const categoryPart = activeCategory !== "all" ? ` in ${activeCategory.toUpperCase()}` : "";
    resultText.textContent = `Showing ${count} product${count === 1 ? "" : "s"}${categoryPart}${searchPart}`;
  }

  searchButton.addEventListener("click", applySearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      applySearch();
    }
  });

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "all";
    setActiveChip(activeCategory);
    applySearch();
  });

  chipFilters.forEach((chip) => {
    chip.addEventListener("click", () => {
      const category = chip.getAttribute("data-category-filter") || "all";
      activeCategory = category;
      setActiveChip(activeCategory);
      applySearch();
    });
  });

  catalog.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const addButton = target.closest("[data-add-id]");
    const productId = addButton ? addButton.getAttribute("data-add-id") : null;
    if (!productId) {
      return;
    }

    addToCart(productId);
    addButton.textContent = "Added";
    setTimeout(() => {
      addButton.textContent = "Add To Cart";
    }, 700);
  });

  const hasValidChip = chipFilters.some((chip) => chip.getAttribute("data-category-filter") === activeCategory);
  if (!hasValidChip) {
    activeCategory = "all";
  }
  setActiveChip(activeCategory);
  applySearch();
}

function initProductPage() {
  const params = readQueryParams();
  const requestedId = params.get("id") || PRODUCTS[0].id;
  const product = findProductById(requestedId) || PRODUCTS[0];

  const image = document.getElementById("productImage");
  const title = document.getElementById("productTitle");
  const summary = document.getElementById("productSummary");
  const price = document.getElementById("productPrice");
  const specList = document.getElementById("productSpecs");
  const addButton = document.getElementById("addCurrentProductBtn");

  if (!image || !title || !summary || !price || !specList || !addButton) {
    return;
  }

  image.src = product.image;
  image.alt = product.alt;
  title.textContent = product.name;
  summary.textContent = product.summary;
  price.textContent = formatPrice(product.price);
  specList.innerHTML = product.specs.map((spec) => `<li>${spec}</li>`).join("");

  addButton.setAttribute("data-add-id", product.id);
  addButton.setAttribute("aria-label", `Add ${product.name} to cart`);

  addButton.addEventListener("click", () => {
    addToCart(product.id);
    addButton.textContent = "Added To Cart";
    setTimeout(() => {
      addButton.textContent = "Add To Cart";
    }, 700);
  });
}

function initCartPage() {
  const itemsContainer = document.getElementById("cartItems");
  const itemCount = document.getElementById("summaryItemCount");
  const subtotal = document.getElementById("summarySubtotal");
  const total = document.getElementById("summaryTotal");
  const checkoutLink = document.getElementById("checkoutLink");

  if (!itemsContainer || !itemCount || !subtotal || !total || !checkoutLink) {
    return;
  }

  function render() {
    const cart = getCart();
    const lines = Object.entries(cart)
      .map(([id, qty]) => {
        const product = findProductById(id);
        if (!product) {
          return null;
        }

        const quantity = Number(qty);
        const lineTotal = product.price * quantity;

        return `
          <div class="item reveal">
            <img src="${product.image}" alt="${product.alt}">
            <div>
              <h3>${product.name}</h3>
              <p class="muted">${product.summary}</p>
              <div class="qty-controls">
                <button class="qty-btn" data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity for ${product.name}">-</button>
                <span>Qty: ${quantity}</span>
                <button class="qty-btn" data-action="increase" data-id="${product.id}" aria-label="Increase quantity for ${product.name}">+</button>
                <button class="qty-btn remove" data-action="remove" data-id="${product.id}" aria-label="Remove ${product.name} from cart">Remove</button>
              </div>
            </div>
            <div class="price">${formatPrice(lineTotal)}</div>
          </div>
        `;
      })
      .filter(Boolean);

    if (!lines.length) {
      itemsContainer.innerHTML = `<p class="muted">Your cart is empty. Add products from the catalog.</p>`;
      checkoutLink.classList.add("disabled");
      checkoutLink.setAttribute("aria-disabled", "true");
      checkoutLink.removeAttribute("href");
      itemCount.textContent = "0";
      subtotal.textContent = formatPrice(0);
      total.textContent = formatPrice(0);
      return;
    }

    itemsContainer.innerHTML = lines.join("");

    const productCount = Object.values(cart).reduce((sum, qty) => sum + Number(qty), 0);
    const totalValue = Object.entries(cart).reduce((sum, [id, qty]) => {
      const product = findProductById(id);
      return product ? sum + product.price * Number(qty) : sum;
    }, 0);

    itemCount.textContent = String(productCount);
    subtotal.textContent = formatPrice(totalValue);
    total.textContent = formatPrice(totalValue);

    checkoutLink.classList.remove("disabled");
    checkoutLink.setAttribute("href", "checkout.html");
    checkoutLink.removeAttribute("aria-disabled");
  }

  itemsContainer.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const action = target.getAttribute("data-action");
    const productId = target.getAttribute("data-id");
    if (!action || !productId) {
      return;
    }

    const cart = getCart();
    const currentQty = Number(cart[productId] || 0);

    if (action === "increase") {
      updateCartQty(productId, currentQty + 1);
    } else if (action === "decrease") {
      updateCartQty(productId, currentQty - 1);
    } else if (action === "remove") {
      updateCartQty(productId, 0);
    }

    render();
  });

  render();
}

function initCheckoutPage() {
  const checkoutItems = document.getElementById("checkoutItems");
  const checkoutTotal = document.getElementById("checkoutTotal");
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutStatus = document.getElementById("checkoutStatus");

  if (!checkoutItems || !checkoutTotal || !checkoutForm || !checkoutStatus) {
    return;
  }

  const cart = getCart();
  const lines = Object.entries(cart)
    .map(([id, qty]) => {
      const product = findProductById(id);
      if (!product) {
        return null;
      }
      const linePrice = product.price * Number(qty);
      return `<li>${product.name} x ${qty} <strong>${formatPrice(linePrice)}</strong></li>`;
    })
    .filter(Boolean);

  const totalValue = Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = findProductById(id);
    return product ? sum + product.price * Number(qty) : sum;
  }, 0);

  checkoutItems.innerHTML = lines.length ? lines.join("") : "<li>Your cart is empty.</li>";
  checkoutTotal.textContent = formatPrice(totalValue);

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!lines.length) {
      checkoutStatus.textContent = "Add items to cart before checkout.";
      return;
    }

    localStorage.removeItem(CART_KEY);
    checkoutStatus.textContent = "Order placed successfully. Redirecting to home...";
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);
  });
}

function init() {
  const page = document.body.getAttribute("data-page");
  if (page === "products") {
    initProductsPage();
  } else if (page === "product") {
    initProductPage();
  } else if (page === "cart") {
    initCartPage();
  } else if (page === "checkout") {
    initCheckoutPage();
  }
}

document.addEventListener("DOMContentLoaded", init);
