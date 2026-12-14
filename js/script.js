/*
    Assignment: 5.5 Project - Grand Opening
    Developer: Christopher Cruz
    Last Updated: December 13, 2026
    File: script.js
    Purpose: Shared JavaScript for every page of the Zero Excuse Fitness store.
             Builds the product cards with loops, runs the shopping cart (add,
             remove, quantities, clear, coupons) and the inventory system that
             tracks stock, saves the cart and stock in localStorage, validates the
             forms, and completes checkout with an order confirmation. Also runs the
             product page, Shop All filters, mobile menu and Network Connection Test.
*/

/* =========================================
   PRODUCT DATA
   -----------------------------------------
   Every product the store sells. Each page
   picks the products it needs from here.
   stock: how many are left (0 = sold out)
========================================= */

const products = [
    { id: "logo-tee", name: "Zero Excuse Logo Tee", price: 34.99, category: "tees", line: "unisex",
      fit: "oversized", colors: ["Washed Black", "Army Green", "Grey"], stock: 25, bestSeller: true,
      image: "logo-tee-front.jpg",
      alt: "Black oversized tee with the red, orange and white Zero Excuse Fitness gorilla logo on the front",
      description: "Oversized washed tee with the gorilla-lifter logo on the front and the EXCUSE 0 print on the back.",
      material: "100% cotton, garment washed",
      imageBack: "logo-tee-back.jpg", altBack: "Back of the tee with EXCUSE above a large white number 0" },
    { id: "classic-hoodie", name: "Classic Logo Hoodie", price: 89.99, category: "hoodies", line: "unisex",
      fit: "regular", colors: ["Black"], stock: 4, bestSeller: true,
      image: "classic-logo-hoodie-black.jpg",
      alt: "Man wearing a black pullover hoodie with the full-color Zero Excuse Fitness gorilla logo on the chest",
      description: "Heavyweight pullover hoodie with the full-color gorilla logo across the chest.",
      material: "80% cotton, 20% polyester fleece" },
    { id: "jersey-tee", name: "Excuse 0 Jersey Tee", price: 32.99, category: "tees", line: "men",
      fit: "oversized", colors: ["Black"], stock: 0, bestSeller: true,
      image: "logo-tee-back.jpg",
      alt: "Back of a black tee with EXCUSE printed above a large white number 0",
      description: "Oversized tee with the EXCUSE 0 jersey print across the back.",
      material: "100% cotton" },
    { id: "dryfit-shirt", name: "Dry-Fit Training Shirt", price: 30.00, category: "tees", line: "men",
      fit: "regular", colors: ["Grey", "Black", "Army Green", "White"], stock: 18, bestSeller: true,
      image: "dryfit-shirt.jpg", alt: "Grey dry-fit training shirt with the Zero Excuse logo on the left chest",
      description: "Lightweight moisture-wicking shirt made for hard sessions.",
      material: "Polyester dry-fit" },
    { id: "washed-hoodie", name: "Oversized Washed Hoodie", price: 89.99, category: "hoodies", line: "unisex",
      fit: "oversized", colors: ["Coffee Brown", "Washed Black", "Grey"], stock: 9,
      image: "washed-hoodie.jpg", alt: "Coffee brown oversized hoodie with a large Zero Excuse logo",
      description: "Dropped-shoulder oversized hoodie with a garment-washed finish.",
      material: "100% cotton fleece, garment washed" },
    { id: "zef-joggers", name: "ZEF Joggers", price: 59.99, category: "sweats", line: "unisex",
      fit: "regular", colors: ["Black", "Grey"], stock: 12,
      image: "zef-joggers.jpg", alt: "Black joggers with the Zero Excuse logo on the upper leg",
      description: "Tapered fleece joggers with a drawstring waist and zip-free side pockets.",
      material: "80% cotton, 20% polyester fleece" },
    { id: "training-shorts", name: "Training Shorts", price: 34.99, category: "shorts", line: "men",
      fit: "regular", colors: ["Black", "Army Green"], stock: 15,
      image: "training-shorts.jpg", alt: "Black training shorts with the Zero Excuse logo on the leg",
      description: "7-inch training shorts with an elastic drawstring waist.",
      material: "Polyester mesh" },
    { id: "dad-hat", name: "ZEF Dad Hat", price: 27.99, category: "hats", line: "unisex",
      fit: "regular", colors: ["Black", "Sand", "Army Green"], stock: 30,
      image: "dad-hat.jpg", alt: "Black dad hat with an embroidered Zero Excuse logo",
      description: "Unstructured cotton dad hat with an embroidered logo patch.",
      material: "100% cotton twill" },
    { id: "high-waist-leggings", name: "No Excuse High-Waist Leggings", price: 54.99, category: "leggings", line: "women",
      fit: "regular", colors: ["Washed Black", "Army Green", "Grey"], stock: 20,
      image: "high-waist-leggings.jpg", alt: "Washed black high-waist leggings with a white logo on the back waistband",
      description: "Squat-proof high-waist leggings with the logo on the back waistband.",
      material: "Nylon and spandex" },
    { id: "seamless-leggings", name: "Seamless Training Leggings", price: 49.99, category: "leggings", line: "women",
      fit: "regular", colors: ["Army Green", "Dusty Blue"], stock: 3,
      image: "seamless-leggings.jpg", alt: "Army green seamless leggings with a white logo on the hip",
      description: "Ribbed seamless leggings with contour lines that move with you.",
      material: "Seamless nylon and spandex" },
    { id: "pocket-leggings", name: "Pocket Leggings", price: 52.99, category: "leggings", line: "women",
      fit: "regular", colors: ["Grey", "Washed Black", "Dusty Blue"], stock: 14,
      image: "pocket-leggings.jpg", alt: "Grey leggings with side phone pockets and a white logo",
      description: "High-waist leggings with deep side pockets for your phone.",
      material: "Nylon and spandex" },
    { id: "sports-bra", name: "ZEF Sports Bra", price: 39.99, category: "sports-bras", line: "women",
      fit: "regular", colors: ["Black", "Dusty Blue", "Red"], stock: 16,
      image: "sports-bra.jpg", alt: "Black racerback sports bra with a white logo on the band",
      description: "Medium-support racerback sports bra with a wide underband.",
      material: "Nylon and spandex" },
    { id: "crop-tee", name: "Logo Crop Tee", price: 30.00, category: "tees", line: "women",
      fit: "regular", colors: ["Apricot", "Black", "White", "Pink"], stock: 22,
      image: "crop-tee.jpg", alt: "Apricot crop tee with a black Zero Excuse logo",
      description: "Boxy cropped cotton tee with the one-color gorilla logo.",
      material: "100% cotton" },
    { id: "biker-shorts", name: "Seamless Biker Shorts", price: 36.99, category: "shorts", line: "women",
      fit: "regular", colors: ["Dusty Blue", "Black", "Hot Pink"], stock: 5,
      image: "biker-shorts.jpg", alt: "Dusty blue biker shorts with a white logo on the leg",
      description: "Seamless high-waist biker shorts with a 6-inch inseam.",
      material: "Seamless nylon and spandex" }
];

/* =========================================
   COUPON CODES
   -----------------------------------------
   percent: how much is taken off
   appliesTo: "all" or one product category
========================================= */

const coupons = {
    ZEROEXCUSE10: { percent: 10, appliesTo: "all", label: "10% off your order" },
    NOEXCUSES20: { percent: 20, appliesTo: "all", label: "20% off your order" },
    HOODIE15: { percent: 15, appliesTo: "hoodies", label: "15% off hoodies" }
};

/* =========================================
   CART
   -----------------------------------------
   Starts with two items. Changes are saved
   in the browser so they carry over from the
   cart page to checkout.
========================================= */

// The cart starts empty. Each item is { id, quantity, details }
let cart = [];
let activeCoupon = "";

// Load the saved cart, coupon and stock counts if there are any
try {
    const savedCart = localStorage.getItem("zefCart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    activeCoupon = localStorage.getItem("zefCoupon") || "";

    // Saved stock is stored as { "logo-tee": 24, ... } and copied onto the products
    const savedStock = JSON.parse(localStorage.getItem("zefStock"));
    if (savedStock) {
        for (const product of products) {
            if (savedStock[product.id] !== undefined) {
                product.stock = savedStock[product.id];
            }
        }
    }
} catch (error) {
    // Storage is blocked in some browsers; the starting values are used instead
}

// Saves the cart, coupon and stock so they stay after a refresh
function saveCart() {
    const stock = {};
    for (const product of products) {
        stock[product.id] = product.stock;
    }
    try {
        localStorage.setItem("zefCart", JSON.stringify(cart));
        localStorage.setItem("zefCoupon", activeCoupon);
        localStorage.setItem("zefStock", JSON.stringify(stock));
    } catch (error) {
        // Nothing to do if storage is blocked
    }
}

/* =========================================
   PRICE HELPERS
========================================= */

// Turns 34.99 into "$34.99"
function formatPrice(amount) {
    return "$" + amount.toFixed(2);
}

// Finds a product by its id
function findProduct(id) {
    for (const product of products) {
        if (product.id === id) {
            return product;
        }
    }
    return null;
}

// Returns the price after the active coupon (if the coupon covers this product)
function getSalePrice(product) {
    const coupon = coupons[activeCoupon];
    if (coupon && (coupon.appliesTo === "all" || coupon.appliesTo === product.category)) {
        return product.price - (product.price * coupon.percent / 100);
    }
    return product.price;
}

// Shows the price, with the old price crossed out when a coupon lowers it
function priceHTML(product) {
    const salePrice = getSalePrice(product);
    if (salePrice < product.price) {
        return `<span class="old-price">${formatPrice(product.price)}</span> <span class="sale-price">${formatPrice(salePrice)}</span>`;
    }
    return formatPrice(product.price);
}

/* =========================================
   PRODUCT CARDS (LOOP)
========================================= */

// Builds the HTML for one product card
function productCardHTML(product) {
    // Photo, or a labeled placeholder until the photo is ready
    let picture = `<div class="photo-placeholder" role="img" aria-label="Photo coming soon: ${product.alt}">Photo coming soon</div>`;
    if (product.image !== "") {
        picture = `<img src="images/${product.image}" alt="${product.alt}">`;
    }

    // Products with a back photo flip to it on hover or tap
    if (product.imageBack) {
        picture = `
            <span class="photo-flip">
                <img src="images/${product.image}" alt="${product.alt}" class="photo-front">
                <img src="images/${product.imageBack}" alt="${product.altBack}" class="photo-back">
            </span>`;
    }

    // Stock label and button from the stock count
    let stockLabel = `<p class="stock-label">In stock: ${product.stock}</p>`;
    let button = `<button type="button" class="button add-to-cart" data-id="${product.id}">Add to Cart</button>`;
    let cardClass = "product-card";
    if (product.stock === 0) {
        stockLabel = `<p class="stock-label sold-out">Out of Stock</p>`;
        button = `<button type="button" class="button add-to-cart" data-id="${product.id}" disabled aria-disabled="true">Out of Stock</button>`;
        cardClass += " out-of-stock";
    } else if (product.stock <= 5) {
        stockLabel = `<p class="stock-label low">Low Stock: only ${product.stock} left</p>`;
    }

    // "1 color" or "3 colors"
    let colorText = product.colors.length + " colors";
    if (product.colors.length === 1) {
        colorText = product.colors[0];
    }

    return `
        <article class="${cardClass}">
            <a href="product.html?id=${product.id}">
                ${picture}
                <h3>${product.name}</h3>
            </a>
            <p class="price">${priceHTML(product)}</p>
            <p class="product-meta">${capitalize(product.fit)} &middot; ${colorText}</p>
            ${stockLabel}
            ${button}
        </article>
    `;
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// Loops through a list of products and puts a card for each one in the grid
function renderProducts(gridId, productList) {
    const grid = document.getElementById(gridId);
    if (!grid) {
        return; // This page doesn't have that grid
    }

    grid.innerHTML = "";
    for (let i = 0; i < productList.length; i++) {
        grid.innerHTML += productCardHTML(productList[i]);
    }

    if (productList.length === 0) {
        grid.innerHTML = `<p class="coming-soon">No products match. Try a different filter.</p>`;
    }
}

// Returns only the products that pass the test function
function filterProducts(test) {
    const results = [];
    products.forEach(function (product) {
        if (test(product)) {
            results.push(product);
        }
    });
    return results;
}

// Fills every product grid that exists on the current page
function showAllProductGrids() {
    // Shop All: every product, narrowed by the line, fit and sort filters
    showShopAll();

    // Home page best sellers
    renderProducts("bestSellerGrid", filterProducts(p => p.bestSeller));

    // Oversized collection
    renderProducts("oversizedGrid", filterProducts(p => p.fit === "oversized"));

    // Men's page: men's and unisex products, one grid per category
    if (document.body.contains(document.getElementById("sweatsGrid"))) {
        const menCategories = ["tees", "hoodies", "sweats", "shorts", "hats"];
        for (const category of menCategories) {
            renderProducts(category + "Grid",
                filterProducts(p => p.category === category && (p.line === "men" || p.line === "unisex")));
        }
    }

    // Women's page: women's and unisex products ("joggers" are in the sweats category)
    if (document.body.contains(document.getElementById("joggersGrid"))) {
        const womenCategories = ["sports-bras", "tees", "shorts", "hoodies", "joggers", "hats"];
        for (const category of womenCategories) {
            let dataCategory = category;
            if (category === "joggers") {
                dataCategory = "sweats";
            }
            renderProducts(category + "Grid",
                filterProducts(p => p.category === dataCategory && (p.line === "women" || p.line === "unisex")));
        }
    }

    // Leggings page (with filters)
    showLeggings();
}

/* =========================================
   SHOP ALL FILTERS
   Shop for (men or women), fit and price sort
========================================= */

function showShopAll() {
    const lineSelect = document.getElementById("shopLine");
    if (!document.getElementById("shopAllGrid")) {
        return;
    }

    let list = products.slice(); // copy so sorting doesn't change the real array
    if (lineSelect) {
        const line = lineSelect.value;
        const fit = document.getElementById("shopFit").value;
        const sort = document.getElementById("shopSort").value;

        // Unisex pieces show up for both men and women
        list = list.filter(p => (line === "all" || p.line === line || p.line === "unisex") &&
                                (fit === "all" || p.fit === fit));

        if (sort === "low") {
            list.sort((a, b) => a.price - b.price);
        } else if (sort === "high") {
            list.sort((a, b) => b.price - a.price);
        }
    }

    renderProducts("shopAllGrid", list);
    const heading = list.length === products.length ? "All Products" : "Matching Products";
    document.getElementById("shopAllCount").textContent = `${heading} (${list.length})`;
}

/* =========================================
   LEGGINGS FILTERS
========================================= */

function showLeggings() {
    const colorSelect = document.getElementById("color");
    const sortSelect = document.getElementById("sort");
    if (!colorSelect || !sortSelect) {
        return;
    }

    // Keep leggings that come in the chosen color
    let list = filterProducts(function (p) {
        return p.category === "leggings" && (colorSelect.value === "all" || p.colors.includes(colorSelect.value));
    });

    // Sort by price if asked
    if (sortSelect.value === "low") {
        list.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    renderProducts("leggingsGrid", list);
    document.getElementById("leggingsCount").textContent = `${list.length} Products`;
}

/* =========================================
   CART PAGE AND ORDER TOTALS
========================================= */

// Adds up the cart and returns every total the summary needs
function calculateTotals() {
    let subtotal = 0;
    let discount = 0;

    for (const item of cart) {
        const product = findProduct(item.id);
        subtotal += product.price * item.quantity;
        discount += (product.price - getSalePrice(product)) * item.quantity;
    }

    const afterDiscount = subtotal - discount;
    let shipping = 6.95;
    if (afterDiscount >= 75 || afterDiscount === 0) {
        shipping = 0; // Free shipping over $75
    }

    return { subtotal, discount, shipping, total: afterDiscount + shipping };
}

// Writes the totals into a <dl> on the page
function showTotals(listId) {
    const list = document.getElementById(listId);
    if (!list) {
        return;
    }
    const totals = calculateTotals();

    let html = `<dt>Subtotal</dt><dd>${formatPrice(totals.subtotal)}</dd>`;
    if (totals.discount > 0) {
        html += `<dt>Discount (${activeCoupon})</dt><dd class="discount">-${formatPrice(totals.discount)}</dd>`;
    }
    html += `<dt>Shipping</dt><dd>${totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}</dd>`;
    html += `<dt>Total</dt><dd class="total">${formatPrice(totals.total)}</dd>`;
    list.innerHTML = html;
}

// Updates the "Cart (2)" count in the menu
function updateCartCount() {
    let count = 0;
    for (const item of cart) {
        count += item.quantity;
    }
    const cartCount = document.getElementById("cartCount");
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// Builds the rows of the cart table
function showCart() {
    const body = document.getElementById("cartItems");
    if (!body) {
        return;
    }

    body.innerHTML = "";
    if (cart.length === 0) {
        body.innerHTML = `<tr><td colspan="5">Your cart is empty. <a href="shop.html">Start shopping</a></td></tr>`;
    }

    cart.forEach(function (item, index) {
        const product = findProduct(item.id);
        let thumb = "";
        if (product.image !== "") {
            thumb = `<img src="images/${product.image}" alt="" class="cart-thumb">`;
        }
        body.innerHTML += `
            <tr>
                <td>
                    ${thumb}
                    <a href="product.html?id=${product.id}">${product.name}</a>
                    <span class="product-meta">${item.details}</span>
                </td>
                <td>${priceHTML(product)}</td>
                <td>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn" data-action="decrease" data-index="${index}" aria-label="Remove one ${product.name}">&minus;</button>
                        <span class="qty-number" aria-label="Quantity">${item.quantity}</span>
                        <button type="button" class="qty-btn" data-action="increase" data-index="${index}" aria-label="Add one ${product.name}" ${product.stock === 0 ? "disabled" : ""}>+</button>
                    </div>
                </td>
                <td>${formatPrice(getSalePrice(product) * item.quantity)}</td>
                <td><button type="button" class="remove-btn" data-action="remove" data-index="${index}" aria-label="Remove ${product.name} from cart">Remove</button></td>
            </tr>
        `;
    });

    // Turn off Checkout and Clear Cart when the cart is empty
    const checkoutLink = document.getElementById("checkoutLink");
    const clearButton = document.getElementById("clearCart");
    if (checkoutLink) {
        checkoutLink.classList.toggle("disabled-link", cart.length === 0);
        checkoutLink.setAttribute("aria-disabled", cart.length === 0);
    }
    if (clearButton) {
        clearButton.disabled = cart.length === 0;
    }

    showTotals("cartTotals");
}

// Builds the item list in the checkout summary
function showCheckoutSummary() {
    const list = document.getElementById("summaryItems");
    if (!list) {
        return;
    }
    list.innerHTML = "";
    for (const item of cart) {
        const product = findProduct(item.id);
        list.innerHTML += `
            <li>${product.name} &times; ${item.quantity}
                <span>${priceHTML(product)}</span>
            </li>
        `;
    }
    showTotals("checkoutTotals");
}

function refreshCartViews() {
    showCart();
    showCheckoutSummary();
    updateCartCount();
}

/* =========================================
   ADD TO CART AND INVENTORY
   -----------------------------------------
   Adding takes one out of stock. Removing or
   lowering a quantity puts it back in stock.
========================================= */

// details is the color and size, like "Grey · L". Cards use the first color.
function addToCart(id, details, quantity = 1) {
    const product = findProduct(id);
    if (!product || product.stock <= 0) {
        return; // Out of stock items can't be added
    }
    if (!details) {
        details = product.colors[0];
    }
    quantity = Math.min(quantity, product.stock); // can't buy more than what is left

    product.stock -= quantity;

    // Same product, color and size already in the cart? Raise the quantity instead
    let item = null;
    for (const cartItem of cart) {
        if (cartItem.id === id && cartItem.details === details) {
            item = cartItem;
        }
    }
    if (item) {
        item.quantity += quantity;
    } else {
        cart.push({ id: id, quantity: quantity, details: details });
    }

    saveCart();
    refreshCartViews();
    showAllProductGrids();
    setUpProductPage();
    showAddedFeedback(product.name);
}

// delta is +1 or -1
function changeQuantity(index, delta) {
    const item = cart[index];
    const product = findProduct(item.id);

    if (delta > 0) {
        if (product.stock <= 0) {
            return; // No more in stock
        }
        product.stock--;
        item.quantity++;
    } else {
        product.stock++;
        item.quantity--;
        if (item.quantity === 0) {
            cart.splice(index, 1);
        }
    }

    saveCart();
    refreshCartViews();
}

function removeItem(index) {
    const item = cart[index];
    findProduct(item.id).stock += item.quantity; // Put it all back in stock
    cart.splice(index, 1);
    saveCart();
    refreshCartViews();
}

function clearCart() {
    if (cart.length === 0) {
        return;
    }
    for (const item of cart) {
        findProduct(item.id).stock += item.quantity;
    }
    cart = [];
    saveCart();
    refreshCartViews();
}

/* =========================================
   VISUAL FEEDBACK
   -----------------------------------------
   When an item is added, an "Added to cart"
   message slides up at the bottom of the page
   and the Cart link in the menu pops and glows
   orange so the shopper sees the count change.
========================================= */

const cartToast = document.createElement("div");
cartToast.className = "cart-toast";
cartToast.setAttribute("role", "status");
cartToast.setAttribute("aria-live", "polite");
document.body.appendChild(cartToast);
let toastTimer;

function showAddedFeedback(name) {
    cartToast.innerHTML = `<strong>${name}</strong> added to your cart. <a href="cart.html">View cart</a>`;
    cartToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => cartToast.classList.remove("show"), 2500);

    const cartLink = document.getElementById("cartCount").parentElement;
    cartLink.classList.remove("cart-bump");
    void cartLink.offsetWidth; // Restarts the animation on quick clicks
    cartLink.classList.add("cart-bump");
}

/* =========================================
   OUT OF STOCK TOOLTIP
   -----------------------------------------
   Follows the cursor over sold out cards.
========================================= */

const stockTooltip = document.createElement("div");
stockTooltip.className = "stock-tooltip";
stockTooltip.textContent = "Out of Stock";
stockTooltip.setAttribute("aria-hidden", "true");
document.body.appendChild(stockTooltip);

document.addEventListener("mousemove", function (event) {
    if (event.target.closest(".product-card.out-of-stock")) {
        stockTooltip.style.left = `${event.clientX + 14}px`;
        stockTooltip.style.top = `${event.clientY + 14}px`;
        stockTooltip.classList.add("show");
    } else {
        stockTooltip.classList.remove("show");
    }
});

/* =========================================
   CLICK HANDLING
   -----------------------------------------
   One listener handles Add to Cart, plus,
   minus, Remove and Clear Cart buttons.
========================================= */

document.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button || button.disabled) {
        return;
    }

    if (button.classList.contains("add-to-cart")) {
        addToCart(button.dataset.id);
    }

    const index = Number(button.dataset.index);
    if (button.dataset.action === "increase") {
        changeQuantity(index, 1);
    } else if (button.dataset.action === "decrease") {
        changeQuantity(index, -1);
    } else if (button.dataset.action === "remove") {
        removeItem(index);
    }

    if (button.id === "clearCart") {
        clearCart();
    }
});

// Checkout link does nothing while the cart is empty
document.addEventListener("click", function (event) {
    const link = event.target.closest("#checkoutLink");
    if (link && cart.length === 0) {
        event.preventDefault();
    }
});

/* =========================================
   COUPON CODE DISCOUNT
========================================= */

// Checks the code and applies the discount if it exists
function applyCoupon() {
    const input = document.getElementById("couponCode");
    const message = document.getElementById("couponMessage");
    const code = input.value.trim().toUpperCase();

    message.classList.remove("error-text", "success-text");

    if (code === "") {
        message.textContent = "Enter a coupon code first.";
        message.classList.add("error-text");
        return false;
    }

    // Validate that the coupon code exists
    if (!(code in coupons)) {
        message.textContent = `"${code}" is not a valid coupon code.`;
        message.classList.add("error-text");
        input.setAttribute("aria-invalid", "true");
        return false;
    }

    // Only allow a category coupon if the cart has something it covers
    const coupon = coupons[code];
    if (coupon.appliesTo !== "all") {
        let match = false;
        for (const item of cart) {
            if (findProduct(item.id).category === coupon.appliesTo) {
                match = true;
            }
        }
        if (!match) {
            message.textContent = `${code} only works on ${coupon.appliesTo}, and there are none in your cart.`;
            message.classList.add("error-text");
            input.setAttribute("aria-invalid", "true");
            return false;
        }
    }

    activeCoupon = code;
    input.removeAttribute("aria-invalid");
    message.textContent = `${code} applied: ${coupon.label}.`;
    message.classList.add("success-text");
    saveCart();
    refreshCartViews();
    return true;
}

/* =========================================
   FORM VALIDATION
   -----------------------------------------
   Each rule returns an error message, or ""
   when the value is OK.
========================================= */

function checkRequired(value, fieldName) {
    if (value.trim() === "") {
        return `${fieldName} is required.`;
    }
    return "";
}

function checkName(value, fieldName) {
    const missing = checkRequired(value, fieldName);
    if (missing) {
        return missing;
    }
    // Letters, spaces, apostrophes, periods and hyphens only
    if (!/^[A-Za-z][A-Za-z' .-]+$/.test(value.trim())) {
        return `${fieldName} can only use letters, spaces, apostrophes and hyphens.`;
    }
    return "";
}

function checkEmail(value) {
    const missing = checkRequired(value, "Email address");
    if (missing) {
        return missing;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
        return "Enter a valid email address, like you@example.com.";
    }
    return "";
}

function checkState(value) {
    const missing = checkRequired(value, "State");
    if (missing) {
        return missing;
    }
    if (!/^[A-Za-z]{2}$/.test(value.trim())) {
        return "Use the 2-letter state code, like VA.";
    }
    return "";
}

function checkZip(value) {
    const missing = checkRequired(value, "ZIP code");
    if (missing) {
        return missing;
    }
    if (!/^\d{5}(-\d{4})?$/.test(value.trim())) {
        return "ZIP code must be 5 digits (or 5 digits, a dash and 4 digits).";
    }
    return "";
}

function checkPhone(value) {
    const missing = checkRequired(value, "Phone number");
    if (missing) {
        return missing;
    }
    // Remove spaces, dashes and parentheses, then count the digits
    const digits = value.replace(/[\s()-]/g, "");
    if (!/^\d{10}$/.test(digits)) {
        return "Phone number must have 10 digits.";
    }
    return "";
}

function checkCardNumber(value) {
    const missing = checkRequired(value, "Card number");
    if (missing) {
        return missing;
    }
    const digits = value.replace(/[\s-]/g, "");
    if (!/^\d{16}$/.test(digits)) {
        return "Card number must be 16 digits.";
    }
    return "";
}

function checkExpiry(value) {
    const missing = checkRequired(value, "Expiration date");
    if (missing) {
        return missing;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value.trim())) {
        return "Use the MM/YY format, like 08/28.";
    }
    // The card can't be expired
    const month = Number(value.slice(0, 2));
    const year = 2000 + Number(value.slice(3, 5));
    const today = new Date();
    const thisMonth = today.getMonth() + 1;
    const thisYear = today.getFullYear();
    if (year < thisYear || (year === thisYear && month < thisMonth)) {
        return "This card has expired.";
    }
    return "";
}

function checkCvv(value) {
    const missing = checkRequired(value, "Security code");
    if (missing) {
        return missing;
    }
    if (!/^\d{3,4}$/.test(value.trim())) {
        return "Security code must be 3 or 4 digits.";
    }
    return "";
}

function checkMessage(value) {
    const missing = checkRequired(value, "Message");
    if (missing) {
        return missing;
    }
    if (value.trim().length < 10) {
        return "Message must be at least 10 characters.";
    }
    return "";
}

// Shows or clears the error under one field. Returns true if the field is valid.
function validateField(fieldId, rule) {
    const field = document.getElementById(fieldId);
    const errorBox = document.getElementById(fieldId + "-error");
    const message = rule(field.value);

    errorBox.textContent = message;
    if (message === "") {
        field.removeAttribute("aria-invalid");
        return true;
    }
    field.setAttribute("aria-invalid", "true");
    return false;
}

// Checks a list of [fieldId, rule] pairs. Moves focus to the first bad field.
function validateFields(rules) {
    let firstBad = null;
    for (const [fieldId, rule] of rules) {
        const ok = validateField(fieldId, rule);
        if (!ok && firstBad === null) {
            firstBad = fieldId;
        }
    }
    if (firstBad !== null) {
        document.getElementById(firstBad).focus();
        return false;
    }
    return true;
}

// Re-check a field when the shopper leaves it, so errors clear as they fix them
function checkOnBlur(rules) {
    for (const [fieldId, rule] of rules) {
        const field = document.getElementById(fieldId);
        field.addEventListener("blur", function () {
            if (field.value.trim() !== "" || field.getAttribute("aria-invalid") === "true") {
                validateField(fieldId, rule);
            }
        });
    }
}

/* =========================================
   CHECKOUT FORMS
========================================= */

const shippingRules = [
    ["shipName", v => checkName(v, "Full name")],
    ["street", v => checkRequired(v, "Street address")],
    ["city", v => checkName(v, "City")],
    ["state", checkState],
    ["zip", checkZip],
    ["phone", checkPhone]
];

const paymentRules = [
    ["cardName", v => checkName(v, "Cardholder name")],
    ["cardNumber", checkCardNumber],
    ["expiry", checkExpiry],
    ["cvv", checkCvv]
];

function setUpCheckout() {
    const paymentForm = document.getElementById("paymentForm");
    if (!paymentForm) {
        return;
    }

    checkOnBlur(shippingRules);
    checkOnBlur(paymentRules);

    // Coupon: Apply button, or Enter inside the coupon box
    const couponInput = document.getElementById("couponCode");
    couponInput.value = activeCoupon;
    document.getElementById("applyCoupon").addEventListener("click", applyCoupon);
    couponInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            applyCoupon();
        }
    });

    paymentForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const summaryError = document.getElementById("formSummaryError");

        if (cart.length === 0) {
            summaryError.textContent = "Your cart is empty.";
            return;
        }

        // Check both forms together; focus goes to the first problem from the top
        const allOk = validateFields(shippingRules.concat(paymentRules));

        if (!allOk) {
            summaryError.textContent = "Please fix the highlighted fields and try again.";
            return;
        }
        summaryError.textContent = "";

        // Everything is valid: build the confirmation
        const totals = calculateTotals();
        const name = document.getElementById("shipName").value.trim();
        const city = document.getElementById("city").value.trim();
        const state = document.getElementById("state").value.trim().toUpperCase();
        const orderNumber = "ZEF-" + Date.now().toString().slice(-6);

        let itemCount = 0;
        let itemsHTML = "";
        for (const item of cart) {
            const product = findProduct(item.id);
            itemCount += item.quantity;
            itemsHTML += `<li>${product.name} &times; ${item.quantity}<span>${formatPrice(getSalePrice(product) * item.quantity)}</span></li>`;
        }

        document.getElementById("confirmationText").textContent =
            `Thanks, ${name}! Order ${orderNumber} is confirmed. ${itemCount} item(s) for ${formatPrice(totals.total)} ship to ${city}, ${state} in 3 to 5 business days. No excuses, just work.`;
        document.getElementById("confirmationItems").innerHTML = itemsHTML;

        // Save the order, then empty the cart. The stock stays down because it sold.
        try {
            localStorage.setItem("zefLastOrder", JSON.stringify({ orderNumber, itemCount, total: totals.total }));
        } catch (error) {
            // Storage blocked
        }
        cart = [];
        activeCoupon = "";
        saveCart();
        refreshCartViews();

        document.getElementById("shippingForm").hidden = true;
        paymentForm.hidden = true;
        const confirmation = document.getElementById("orderConfirmation");
        confirmation.hidden = false;
        confirmation.focus();
    });
}

/* =========================================
   CONTACT AND SIGNUP FORMS
========================================= */

const contactRules = [
    ["contactEmail", checkEmail],
    ["contactMessage", checkMessage]
];

function setUpContact() {
    const form = document.getElementById("contactForm");
    if (!form) {
        return;
    }
    checkOnBlur(contactRules);

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const success = document.getElementById("contactSuccess");
        success.textContent = "";

        if (!validateFields(contactRules)) {
            return;
        }

        let name = document.getElementById("contactName").value.trim();
        if (name === "") {
            name = "there";
        }
        success.textContent = `Thanks, ${name}! Your message was sent. We'll reply to ${document.getElementById("contactEmail").value.trim()} soon.`;
        form.reset();
    });
}

function setUpSignup() {
    const form = document.getElementById("signupForm");
    if (!form) {
        return;
    }
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const success = document.getElementById("signupSuccess");
        success.textContent = "";
        if (validateField("signup-email", checkEmail)) {
            success.textContent = "You're in! Use code ZEROEXCUSE10 for 10% off your first order.";
            form.reset();
        }
    });
}

/* =========================================
   PRODUCT PAGE
   Reads ?id= from the address and builds the
   page from that product's object
========================================= */

function setUpProductPage() {
    const detail = document.getElementById("productDetail");
    if (!detail) {
        return;
    }

    const id = new URLSearchParams(location.search).get("id") || "logo-tee";
    const product = findProduct(id);
    if (!product) {
        detail.innerHTML = `<p>Sorry, that product wasn't found. <a href="shop.html">Back to Shop All</a></p>`;
        return;
    }

    document.title = `${product.name} | Zero Excuse Fitness`;
    document.getElementById("crumbName").textContent = product.name;
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productPrice").innerHTML = priceHTML(product);
    document.getElementById("productDescription").textContent = product.description;

    // Photos: front, plus the back if there is one
    let photos = `<img src="images/${product.image}" alt="${product.alt}">`;
    if (product.imageBack) {
        photos += `<img src="images/${product.imageBack}" alt="${product.altBack}">`;
    }
    document.getElementById("productPhotos").innerHTML = photos;

    // Stock label and button
    const stock = document.getElementById("productStock");
    const addButton = document.getElementById("productAdd");
    stock.classList.remove("low", "sold-out");
    if (product.stock === 0) {
        stock.textContent = "Out of Stock";
        stock.classList.add("sold-out");
        addButton.disabled = true;
        addButton.textContent = "Out of Stock";
    } else {
        stock.textContent = product.stock <= 5 ? `Low Stock: only ${product.stock} left` : `In stock: ${product.stock}`;
        if (product.stock <= 5) {
            stock.classList.add("low");
        }
        addButton.disabled = false;
        addButton.textContent = "Add to Cart";
    }

    // Color and size choices only need to be built once
    const colorBox = document.getElementById("colorChoices");
    if (colorBox.children.length === 0) {
        product.colors.forEach((color, i) => {
            colorBox.innerHTML += `
                <input type="radio" id="color-${i}" name="color" value="${color}" ${i === 0 ? "checked" : ""}>
                <label for="color-${i}">${color}</label>`;
        });

        const sizes = product.category === "hats" ? ["One Size"] : ["XS", "S", "M", "L", "XL", "2XL"];
        const sizeBox = document.getElementById("sizeChoices");
        sizes.forEach((size, i) => {
            sizeBox.innerHTML += `
                <input type="radio" id="size-${i}" name="size" value="${size}" ${size === "M" || sizes.length === 1 ? "checked" : ""}>
                <label for="size-${i}">${size}</label>`;
        });

        document.getElementById("productDetails").innerHTML = `
            <li>Fit: ${capitalize(product.fit)}</li>
            <li>Material: ${product.material}</li>
            <li>Colors: ${product.colors.join(", ")}</li>
            <li>Sizes: ${sizes.length === 1 ? "One Size" : "XS to 2XL"}</li>`;

        document.getElementById("productForm").addEventListener("submit", function (event) {
            event.preventDefault();
            const quantityInput = document.getElementById("quantity");
            const error = document.getElementById("quantity-error");
            const quantity = Number(quantityInput.value);

            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
                error.textContent = "Choose a quantity from 1 to 10.";
                quantityInput.setAttribute("aria-invalid", "true");
                return;
            }
            if (quantity > product.stock) {
                error.textContent = `Only ${product.stock} left in stock.`;
                quantityInput.setAttribute("aria-invalid", "true");
                return;
            }
            error.textContent = "";
            quantityInput.removeAttribute("aria-invalid");

            const color = document.querySelector('input[name="color"]:checked').value;
            const size = document.querySelector('input[name="size"]:checked').value;
            addToCart(product.id, `${color} · ${size}`, quantity);
        });
    }
}

/* =========================================
   MOBILE MENU
   The Menu button shows and hides the links
   on small screens
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
if (menuToggle) {
    menuToggle.addEventListener("click", function () {
        const menu = document.getElementById("mainMenu");
        const open = menu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", open);
    });
}

/* =========================================
   NETWORK CONNECTION TEST
   Reads the page address to show the host,
   port and protocol. A cookie named
   zefLastLaunch remembers the last launch.
========================================= */

function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
    for (let cookie of document.cookie.split(";")) {
        cookie = cookie.trim();
        if (cookie.startsWith(name + "=")) {
            return decodeURIComponent(cookie.substring(name.length + 1));
        }
    }
    return "";
}

function runNetworkTest() {
    const status = document.getElementById("networkStatus");
    if (!status) {
        return;
    }

    const host = location.hostname;
    const isLocal = host === "localhost" || host === "127.0.0.1";
    const isFile = location.protocol === "file:";

    // Connection details from the page address
    document.getElementById("netHost").textContent = host || "None (opened as a file)";
    document.getElementById("netPort").textContent = location.port || (isFile ? "None (opened as a file)" : "Default port");
    document.getElementById("netProtocol").textContent = location.protocol.replace(":", "").toUpperCase();

    // Show the previous launch, then save this one
    const lastLaunch = getCookie("zefLastLaunch");
    const lastText = document.getElementById("netLastLaunch");
    const now = new Date().toLocaleString();
    if (!isFile) {
        setCookie("zefLastLaunch", now, 30);
        lastText.textContent = lastLaunch || `${now} (first launch)`;
    } else {
        lastText.textContent = "Not saved. Cookies need the page to run on a server.";
    }

    // Status banner
    const title = document.getElementById("networkTitle");
    const message = document.getElementById("networkMessage");
    status.classList.remove("online", "offline");
    if (isLocal) {
        status.classList.add("online");
        title.textContent = "Local Network Connected";
        message.textContent = `The store is running on a local server at ${location.host}. Tested ${now}.`;
    } else if (!isFile) {
        status.classList.add("online");
        title.textContent = "Live Website Connected";
        message.textContent = `The store is hosted online at ${host}. Tested ${now}.`;
    } else {
        status.classList.add("offline");
        title.textContent = "No Network Detected";
        message.textContent = "This page was opened as a file. Launch it with Live Preview to connect.";
    }
}

const netRefresh = document.getElementById("netRefresh");
if (netRefresh) {
    netRefresh.addEventListener("click", () => location.reload());
}

/* =========================================
   START EVERYTHING WHEN THE PAGE LOADS
========================================= */

showAllProductGrids();
refreshCartViews();
setUpProductPage();
runNetworkTest();
setUpCheckout();
setUpContact();
setUpSignup();

// Shop All filters rebuild the grid when a choice changes
const shopFilters = document.getElementById("shopFilters");
if (shopFilters) {
    shopFilters.addEventListener("change", showShopAll);
    shopFilters.addEventListener("submit", event => event.preventDefault());
}

// Leggings filters rebuild the grid when a choice changes
const leggingsFilters = document.getElementById("leggingsFilters");
if (leggingsFilters) {
    leggingsFilters.addEventListener("change", showLeggings);
    leggingsFilters.addEventListener("submit", event => event.preventDefault());
}
