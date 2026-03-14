let products = [];

let activeCategory = "all";
let activePetFilter = "all";
let searchQuery = "";
let sortMode = "featured";
let isLoadingProducts = false;
let loadError = "";

const cart = new Map();

const productsGrid = document.getElementById("productsGrid");
const productsTitle = document.getElementById("productsTitle");
const productsSubtitle = document.getElementById("productsSubtitle");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartButton = document.getElementById("closeCartButton");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const toast = document.getElementById("toast");

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function updateSectionText() {
  const categoryNames = {
    all: "All products",
    food: "Pet food",
    clothes: "Clothes for pets",
    medicine: "Pet medicine",
    toys: "Pet toys",
    accessories: "Pet accessories",
  };

  const petText =
    activePetFilter === "all"
      ? "cats and dogs"
      : activePetFilter === "dog"
      ? "dogs"
      : "cats";

  productsTitle.textContent =
    activeCategory === "all"
      ? "All products"
      : `${categoryNames[activeCategory]}`;

  if (activeCategory === "all") {
    productsSubtitle.textContent = `Browse food, clothes, medicines, toys and accessories for your ${petText}.`;
  } else {
    productsSubtitle.textContent = `Handpicked ${categoryNames[activeCategory].toLowerCase()} for your ${petText}.`;
  }
}

function getFilteredProducts() {
  return products
    .filter((p) => {
      const matchesCategory =
        activeCategory === "all" ? true : p.category === activeCategory;
      const matchesPet =
        activePetFilter === "all" ? true : p.for === activePetFilter;
      const matchesSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesPet && matchesSearch;
    })
    .sort((a, b) => {
      if (sortMode === "low-to-high") {
        return a.price - b.price;
      }
      if (sortMode === "high-to-low") {
        return b.price - a.price;
      }
      return 0;
    });
}

function renderProducts() {
  const items = getFilteredProducts();
  productsGrid.innerHTML = "";

  if (isLoadingProducts) {
    productsGrid.innerHTML =
      '<p style="color:#9ca3af;font-size:13px;margin:8px 0;">Loading products...</p>';
    return;
  }

  if (loadError) {
    productsGrid.innerHTML = `<p style="color:#f97373;font-size:13px;margin:8px 0;">${loadError}</p>`;
    return;
  }

  if (items.length === 0) {
    productsGrid.innerHTML =
      '<p style="color:#9ca3af;font-size:13px;margin:8px 0;">No products found. Try a different search.</p>';
    return;
  }

  const fragment = document.createDocumentFragment();

  items.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const tag = document.createElement("div");
    tag.className = "product-tag";
    tag.textContent = product.tag;
    card.appendChild(tag);

    const media = document.createElement("div");
    media.className = "product-media";

    const image = document.createElement("div");
    image.className = "product-image";
    image.textContent = product.emoji;

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const meta = document.createElement("div");
    meta.className = "product-meta";

    const petPill = document.createElement("span");
    petPill.className = "pill";
    petPill.textContent = product.for === "dog" ? "For dogs" : "For cats";

    const weight = document.createElement("span");
    weight.textContent = product.weight;

    meta.appendChild(petPill);
    meta.appendChild(weight);

    info.appendChild(name);
    info.appendChild(meta);

    media.appendChild(image);
    media.appendChild(info);

    const footer = document.createElement("div");
    footer.className = "product-footer";

    const price = document.createElement("div");
    price.className = "price";

    const main = document.createElement("span");
    main.className = "price-main";
    main.textContent = formatPrice(product.price);

    const per = document.createElement("span");
    per.className = "price-meta";
    per.textContent =
      product.category === "food" ? `Per bag • ${product.weight}` : product.weight;

    price.appendChild(main);
    price.appendChild(per);

    const addButton = document.createElement("button");
    addButton.className = "btn-add";
    addButton.innerHTML = `<span>➕</span><span>Add</span>`;
    addButton.addEventListener("click", () => addToCart(product));

    footer.appendChild(price);
    footer.appendChild(addButton);

    card.appendChild(media);
    card.appendChild(footer);

    fragment.appendChild(card);
  });

  productsGrid.appendChild(fragment);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function addToCart(product) {
  const current = cart.get(product.id) || { product, qty: 0 };
  cart.set(product.id, { product, qty: current.qty + 1 });
  updateCartBadge();
  renderCart();
  showToast(`${product.name} added to cart`);
}

function updateCartBadge() {
  let count = 0;
  cart.forEach((item) => {
    count += item.qty;
  });
  cartCount.textContent = count;
}

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.size === 0) {
    cartItemsContainer.innerHTML =
      '<p class="cart-empty">Your cart is empty. Start by adding some pet goodies!</p>';
    cartTotal.textContent = "₹0";
    checkoutButton.disabled = true;
    return;
  }

  const fragment = document.createDocumentFragment();
  let total = 0;

  cart.forEach(({ product, qty }) => {
    total += product.price * qty;

    const item = document.createElement("div");
    item.className = "cart-item";

    const icon = document.createElement("div");
    icon.className = "cart-item-icon";
    icon.textContent = product.emoji;

    const main = document.createElement("div");
    main.className = "cart-item-main";

    const title = document.createElement("h4");
    title.className = "cart-item-title";
    title.textContent = product.name;

    const meta = document.createElement("div");
    meta.className = "cart-item-meta";
    meta.textContent = `${product.category} • ${
      product.for === "dog" ? "Dog" : "Cat"
    } • ${product.weight}`;

    main.appendChild(title);
    main.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";

    const qtyControl = document.createElement("div");
    qtyControl.className = "qty-control";

    const decBtn = document.createElement("button");
    decBtn.textContent = "−";
    decBtn.addEventListener("click", () => changeQuantity(product.id, qty - 1));

    const qtySpan = document.createElement("span");
    qtySpan.textContent = qty;

    const incBtn = document.createElement("button");
    incBtn.textContent = "+";
    incBtn.addEventListener("click", () => changeQuantity(product.id, qty + 1));

    qtyControl.appendChild(decBtn);
    qtyControl.appendChild(qtySpan);
    qtyControl.appendChild(incBtn);

    const price = document.createElement("div");
    price.className = "cart-item-price";
    price.textContent = formatPrice(product.price * qty);

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-button";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => removeFromCart(product.id));

    actions.appendChild(qtyControl);
    actions.appendChild(price);
    actions.appendChild(removeBtn);

    item.appendChild(icon);
    item.appendChild(main);
    item.appendChild(actions);

    fragment.appendChild(item);
  });

  cartItemsContainer.appendChild(fragment);
  cartTotal.textContent = formatPrice(total);
  checkoutButton.disabled = total === 0;
}

function changeQuantity(productId, newQty) {
  if (!cart.has(productId)) return;
  if (newQty <= 0) {
    cart.delete(productId);
  } else {
    const { product } = cart.get(productId);
    cart.set(productId, { product, qty: newQty });
  }
  updateCartBadge();
  renderCart();
}

function removeFromCart(productId) {
  if (!cart.has(productId)) return;
  cart.delete(productId);
  updateCartBadge();
  renderCart();
}

function openCart() {
  cartDrawer.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
}

function handleCheckout() {
  if (cart.size === 0) return;
  alert(
    "This is a front-end demo only.\n\nIn a real project, you would now:\n• Ask for delivery address\n• Choose payment method (UPI, card, COD)\n• Confirm the order and show order ID."
  );
}

document.querySelectorAll(".menu-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".menu-item").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    updateSectionText();
    renderProducts();
  });
});

document.querySelectorAll(".toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activePetFilter = btn.dataset.pet;
    updateSectionText();
    renderProducts();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (e) => {
  sortMode = e.target.value;
  renderProducts();
});

cartButton.addEventListener("click", openCart);
cartOverlay.addEventListener("click", closeCart);
closeCartButton.addEventListener("click", closeCart);
checkoutButton.addEventListener("click", handleCheckout);
async function loadProducts() {
  try {
    isLoadingProducts = true;
    loadError = "";
    renderProducts();

    const res = await fetch("/api/products");
    if (!res.ok) {
      throw new Error("Failed to load products. Please try again.");
    }
    const data = await res.json();
    products = Array.isArray(data) ? data : [];
  } catch (err) {
    console.error(err);
    loadError = "Could not load products from server.";
  } finally {
    isLoadingProducts = false;
    renderProducts();
  }
}

updateSectionText();
renderCart();
loadProducts();

// ----- Chatbot (right-bottom): clarify user doubts -----
const chatbotPanel = document.getElementById("chatbotPanel");
const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotMessages = document.getElementById("chatbotMessages");
const chatbotInput = document.getElementById("chatbotInput");
const chatbotSend = document.getElementById("chatbotSend");

function openChatbot() {
  chatbotPanel.classList.add("open");
  chatbotPanel.setAttribute("aria-hidden", "false");
  chatbotToggle.setAttribute("aria-expanded", "true");
  chatbotToggle.setAttribute("aria-label", "Close chat");
  chatbotInput.focus();
}

function closeChatbot() {
  chatbotPanel.classList.remove("open");
  chatbotPanel.setAttribute("aria-hidden", "true");
  chatbotToggle.setAttribute("aria-expanded", "false");
  chatbotToggle.setAttribute("aria-label", "Open chat");
}

function appendMessage(text, isUser) {
  const wrap = document.createElement("div");
  wrap.className = "chat-msg " + (isUser ? "user" : "bot");
  const avatar = document.createElement("span");
  avatar.className = "msg-avatar";
  avatar.textContent = isUser ? "👤" : "🐾";
  const p = document.createElement("p");
  p.textContent = text;
  wrap.appendChild(avatar);
  wrap.appendChild(p);
  chatbotMessages.appendChild(wrap);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotReply(userText) {
  const t = userText.toLowerCase().trim();
  if (!t) return "Type a question and I'll try to help!";

  if (/\b(delivery|deliver|shipping|free delivery|when will i get)\b/.test(t)) {
    return "We offer free delivery on orders above ₹999. For smaller orders, a nominal delivery fee may apply. Delivery usually takes 3–5 business days. You can track your order once it's shipped.";
  }
  if (/\b(pay|payment|upi|cod|cash|card|checkout)\b/.test(t)) {
    return "At checkout you can pay via UPI, card, or choose Cash on Delivery (COD). All payments are secure.";
  }
  if (/\b(categor|food|clothes|medicine|toys|accessories|what do you sell)\b/.test(t)) {
    return "We have: Pet food 🍖, Clothes for pets 👕, Pet medicine 💊, Pet toys 🧸, and Pet accessories 🎀. Use the sidebar to filter by category, or search in the search bar.";
  }
  if (/\b(dog|cat|which pet)\b/.test(t)) {
    return "We cater to both dogs and cats. Use the 'Shop for' filter in the sidebar to see products for Dogs, Cats, or All.";
  }
  if (/\b(help|support|contact|problem|issue|complaint)\b/.test(t)) {
    return "You can use this chat for quick questions. For detailed support, use the 'Contact support' button in the sidebar—our vet-approved team is there to help with product advice and orders.";
  }
  if (/\b(return|refund|cancel order)\b/.test(t)) {
    return "For returns or refunds, please contact our support team via the 'Contact support' option in the sidebar. We'll guide you through the process.";
  }
  if (/\b(hello|hi|hey)\b/.test(t) && t.length < 15) {
    return "Hello! How can I help you today? Ask about delivery, products, or anything else.";
  }
  if (/\b(thank|thanks)\b/.test(t)) {
    return "You're welcome! Anything else you'd like to know?";
  }
  if (/\b(bye|goodbye)\b/.test(t)) {
    return "Bye! Feel free to come back if you have more questions. Have a great day! 🐾";
  }

  return "I'm not sure about that. You can ask me about: delivery & shipping, payment options, product categories (food, clothes, medicine, toys, accessories), or contact support. How can I help?";
}

function sendUserMessage() {
  const text = chatbotInput.value.trim();
  if (!text) return;
  appendMessage(text, true);
  chatbotInput.value = "";

  const reply = getBotReply(text);
  setTimeout(() => appendMessage(reply, false), 400);
}

chatbotToggle.addEventListener("click", () => {
  if (chatbotPanel.classList.contains("open")) closeChatbot();
  else openChatbot();
});
chatbotClose.addEventListener("click", closeChatbot);
chatbotSend.addEventListener("click", sendUserMessage);
chatbotInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendUserMessage();
});

