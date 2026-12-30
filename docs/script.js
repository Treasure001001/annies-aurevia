
/* =================================
   PRODUCT DATA
================================= */

const products = [
    {
        name: "Yara Candy",
        size: "30ml",
        price: 4500,
        image: "images/IMG_6e78619a-b8c1-4572-9892-a42107af1bc9.jpg",
        category: "perfumes"
    },
    {
        name: "Imperio Way",
        size: "25ml",
        price: 5000,
        image: "images/IMG_fafd7d4a-1777-42fd-9886-7968b2fb1dd6.jpg",
        category: "perfumes"
    },
    {
        name: "Happiness",
        size: "75ml",
        price: 4000,
        image: "images/IMG_39b81f9c-5200-487e-bf99-a7be9e648339.jpg",
        category: "body-mists"
    },
    {
        name: "24K Pour Homme",
        size: "100ml",
        price: 4000,
        image: "images/IMG_82f686b3-7fe0-4fcb-a683-13d1403b4659.jpg",
        category: "perfumes"
    },
    {
        name: "Storm Hawkeye",
        size: "250ml",
        price: 5000,
        image: "images/IMG_f8da383a-f00e-4226-8152-8bdd77aaff66.jpg",
        category: "perfumes"
    },
    {
        name: "KAlY Silent Ways",
        size: "88ml",
        price: 5000,
        image: "images/IMG_f5cf9a92-04aa-44b5-a6c5-a65a3e482ea9.jpg",
        category: "perfumes"
    },
    {
        name: "9PM Rebel",
        size: "250ml",
        price: 4000,
        image: "images/IMG_8b654166-2b1e-43ec-95d3-50f2e68fc5a8.jpg",
        category: "perfumes"
    },
    {
        name: "Monogotas Vanilla",
        size: "100ml",
        price: 4000,
        image: "images/IMG_6a062e7c-5fc3-4054-8a9e-3bf34d5d94c7.jpg",
        category: "perfumes"
    },
    {
        name: "Ashantee Floral",
        size: "100ml",
        price: 6000,
        image: "images/IMG_05d2f028-81ce-4926-b022-f7b03b41d42b.jpg",
        category: "perfumes"
    },
    {
        name: "Matador",
        size: "100ml",
        price: 4000,
        image: "images/IMG_047f2a26-d97e-4b7f-bc5f-4d7f6dfeacc0.jpg",
        category: "perfumes"
    },
    {
        name: "Emergency",
        size: "100ml",
        price: 4000,
        image: "images/IMG_fb1743dc-b87a-4399-bcfd-4d0cd7ba5355.jpg",
        category: "perfumes"
    },
    {
        name: "Lasgidi Juicy Crush",
        size: "100ml",
        price: 2500,
        image: "images/IMG_3f64bc04-89b2-4fdd-bab7-419c00b6bebe.jpg",
        category: "body-mists"
    },
    {
        name: "Lasgidi Vanilla Crush",
        size: "100ml",
        price: 2500,
        image: "images/IMG_0b5472fd-72a8-4bc8-8ac0-b89e8da6c827.jpg",
        category: "body-mists"
    },
    {
        name: "Mousuf",
        size: "50ml",
        price: 5000,
        image: "images/IMG_c245fdbe-01ab-4f9d-88a0-86702ab5f7d4.jpg",
        category: "perfumes"
    },
    {
        name: "Nivea Men Dry Impact 72hrs",
        size: "50ml",
        price: 2500,
        image: "images/IMG_c2ca937b-2f3b-4127-a265-34a181484432.jpg",
        category: "deodorants"
    },
    {
        name: "Karis Premium All Day Fresh",
        size: "200ml",
        price: 4500,
        image: "images/IMG_8ec1b136-f2bb-427c-b988-359c50813a00.jpg",
        category: "deodorants"
    },
    {
        name: "Global Radio",
        size: "200ml",
        price: 4500,
        image: "images/IMG_fc4595a4-9bae-4366-832a-ee6fc3b91a9c.jpg",
        category: "body-mists"
    },
    {
        name: "Storm Elixir Inferno",
        size: "200ml",
        price: 4000,
        image: "images/IMG_4848186b-3ec1-4371-afb9-dce84db98475.jpg",
        category: "body-mists"
    },
    {
        name: "Party Time",
        size: "100ml",
        price: 6000,
        image: "images/IMG_2186558c-4260-4dcc-a609-8067e6725a1c.jpg",
        category: "perfumes"
    }
];


/* =================================
   GENERAL HELPERS
================================= */

// Format prices automatically in Nigerian Naira.
function formatPrice(price) {
    return `₦${Number(price).toLocaleString("en-NG")}`;
}

// Check whether a real image link has been supplied.
function hasImage(product) {
    return product.image &&
        !product.image.includes("PASTE-YOUR-IMAGE-LINK-HERE");
}


/* =================================
   HERO SLIDER
================================= */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".slider-dot");
const nextButton = document.querySelector(".slider-next");
const prevButton = document.querySelector(".slider-prev");

let currentSlide = 0;
let sliderInterval;

function showSlide(index) {

    if (!slides.length || !dots.length) return;

    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function startSlider() {

    if (!slides.length) return;

    clearInterval(sliderInterval);

    sliderInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startSlider();
    });
}

if (prevButton) {
    prevButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startSlider();
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
        startSlider();
    });
});

startSlider();


/* =================================
   PRODUCT CATALOGUE
================================= */

const productGrid = document.getElementById("product-grid");

let currentCategory = "all";
let currentSearch = "";

function renderProducts() {

    if (!productGrid) return;

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            currentCategory === "all" ||
            product.category === currentCategory;

        const searchText = currentSearch.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.replace("-", " ").toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="no-products">
                <p>No products found.</p>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => {

        const imageContent = hasImage(product)
            ? `<img src="${product.image}" alt="${product.name}">`
            : `<div class="product-placeholder">Product image</div>`;

        const categoryName = product.category
            .replace("-", " ")
            .replace(/\b\w/g, letter => letter.toUpperCase());

        return `
            <article class="product-card" data-name="${product.name}">

                <div class="product-image">
                    ${imageContent}
                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${categoryName}
                    </span>

                    <h3 class="product-name">
                        ${product.name}
                    </h3>

                    <p class="product-size">
                        ${product.size || "Size to be confirmed"}
                    </p>

                </div>

            </article>
        `;

    }).join("");

    // Open product details when a product card is clicked.
    document.querySelectorAll(".product-card").forEach(card => {

        card.addEventListener("click", () => {

            const product = products.find(
                item => item.name === card.dataset.name
            );

            if (product) {
                openProduct(product);
            }

        });

    });
}


/* =================================
   CATEGORY FILTERS
================================= */

document.querySelectorAll(".filter-button").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-button").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.filter;

        renderProducts();

    });

});


/* =================================
   PRODUCT DETAILS MODAL
================================= */

const productModal = document.getElementById("product-modal");

function openProduct(product) {

    if (!productModal) return;

    document.getElementById("modal-name").textContent =
        product.name;

    document.getElementById("modal-size").textContent =
        product.size || "Size to be confirmed";

    document.getElementById("modal-price").textContent =
        product.price !== null && product.price !== undefined
            ? formatPrice(product.price)
            : "Price coming soon";

    const modalImage = document.getElementById("modal-image");

    if (modalImage) {

        modalImage.innerHTML = hasImage(product)
            ? `<img src="${product.image}" alt="${product.name}">`
            : `<div class="product-placeholder">Product image</div>`;

    }

    productModal.classList.add("open");
}


// Close modal using the close button.
const modalClose = document.getElementById("modal-close");

if (modalClose) {

    modalClose.addEventListener("click", () => {
        productModal.classList.remove("open");
    });

}


// Close modal by clicking outside its content.
if (productModal) {

    productModal.addEventListener("click", event => {

        if (event.target === productModal) {
            productModal.classList.remove("open");
        }

    });

}


// Close modal using Escape key.
document.addEventListener("keydown", event => {

    if (event.key === "Escape" && productModal) {
        productModal.classList.remove("open");
    }

});


/* =================================
   PRODUCT SEARCH
================================= */

const searchForm = document.getElementById("search-form");

if (searchForm) {

    searchForm.addEventListener("submit", event => {

        event.preventDefault();

        const searchInput = document.getElementById("site-search");

        currentSearch = searchInput.value.trim();

        renderProducts();

        // Take the customer to the product section.
        document.getElementById("shop")?.scrollIntoView({
            behavior: "smooth"
        });

    });

}


// Show all products again when the search field is cleared.
const searchInput = document.getElementById("site-search");

if (searchInput) {

    searchInput.addEventListener("input", () => {

        if (!searchInput.value.trim()) {
            currentSearch = "";
            renderProducts();
        }

    });

}


/* =================================
   INITIALIZE SHOP
================================= */

renderProducts();


/* =================================
   SHOPPING CART SYSTEM
================================= */

// Load previously saved cart.
let cart = JSON.parse(localStorage.getItem("aureviaCart")) || [];

const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.querySelector(".cart-count");

const cartButton = document.querySelector(".cart-action");
const cartClose = document.getElementById("cart-close");
const continueShopping = document.getElementById("continue-shopping");
const addToCartButton = document.getElementById("add-to-cart");


/* OPEN AND CLOSE CART */

function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
    document.body.style.overflow = "";
}

cartButton.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
continueShopping.addEventListener("click", closeCart);


/* SAVE CART */

function saveCart() {
    localStorage.setItem("aureviaCart", JSON.stringify(cart));
}


/* UPDATE CART COUNT */

function updateCartCount() {

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;
}


/* ADD PRODUCT TO CART */

addToCartButton.addEventListener("click", () => {

    const productName = document.getElementById("modal-name").textContent;

    const product = products.find(item => item.name === productName);

    if (!product) return;

    if (product.price === null || product.price === undefined) {
        alert("This product does not have a price yet.");
        return;
    }

    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: product.name,
            size: product.size,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    // Close product details and open shopping cart.
    productModal.classList.remove("open");
    openCart();

});


/* DISPLAY CART ITEMS */

function renderCart() {

    updateCartCount();

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <div class="empty-cart-icon">♡</div>

                <h3>Your cart is empty</h3>

                <p>Looks like you haven't found your favourites yet.</p>

            </div>
        `;

        cartTotal.textContent = "₦0";

        return;
    }

    cartItems.innerHTML = cart.map(item => {

        const imageContent = item.image &&
            !item.image.includes("PASTE-YOUR-IMAGE-LINK-HERE")
            ? `<img src="${item.image}" alt="${item.name}">`
            : `<div class="product-placeholder">Image</div>`;

        return `
            <div class="cart-item">

                <div class="cart-item-image">
                    ${imageContent}
                </div>

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>${item.size || "Fragrance"}</p>

                    <span class="cart-item-price">
                        ${formatPrice(item.price)}
                    </span>

                    <div class="quantity-controls">

                        <button data-action="decrease" data-name="${item.name}">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button data-action="increase" data-name="${item.name}">
                            +
                        </button>

                    </div>

                    <button class="remove-item"
                        data-action="remove"
                        data-name="${item.name}">
                        Remove
                    </button>

                </div>

            </div>
        `;

    }).join("");

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = formatPrice(total);
}


/* CHANGE QUANTITIES AND REMOVE PRODUCTS */

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productName = button.dataset.name;
    const action = button.dataset.action;

    const item = cart.find(product => product.name === productName);

    if (!item) return;

    if (action === "increase") {
        item.quantity += 1;
    }

    if (action === "decrease") {
        item.quantity -= 1;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.name !== productName);
        }
    }

    if (action === "remove") {
        cart = cart.filter(product => product.name !== productName);
    }

    saveCart();
    renderCart();

});


/* INITIAL CART DISPLAY */

renderCart();


/* CHECKOUT - NEXT DEVELOPMENT STAGE */

/* =================================
   CHECKOUT AND ORDER SUBMISSION
================================= */

const checkoutOverlay = document.getElementById("checkout-overlay");
const checkoutButton = document.getElementById("checkout-button");
const checkoutClose = document.getElementById("checkout-close");
const checkoutForm = document.getElementById("checkout-form");
const checkoutOrderItems = document.getElementById("checkout-order-items");
const checkoutSubtotal = document.getElementById("checkout-subtotal");


// Display the customer's order inside checkout.
function renderCheckoutSummary() {
    checkoutOrderItems.innerHTML = cart.map(item => `
        <div class="checkout-order-item">
            <span>
                ${item.name} (${item.size}) × ${item.quantity}
            </span>
            <strong>${formatPrice(item.price * item.quantity)}</strong>
        </div>
    `).join("");

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    checkoutSubtotal.textContent = formatPrice(subtotal);
}


// Open checkout.
checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    closeCart();
    renderCheckoutSummary();

    checkoutOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
});


// Close checkout.
function closeCheckout() {
    checkoutOverlay.classList.remove("open");
    document.body.style.overflow = "";
}

checkoutClose.addEventListener("click", closeCheckout);

checkoutOverlay.addEventListener("click", event => {
    if (event.target === checkoutOverlay) {
        closeCheckout();
    }
});


// Send the order to the business WhatsApp.
checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        closeCheckout();
        return;
    }

    const whatsappLink = document.getElementById("whatsapp-contact");

    if (!whatsappLink) {
        alert("The business WhatsApp number has not been configured.");
        return;
    }

    const whatsappNumber = whatsappLink.href
        .replace(/\/+$/, "")
        .split("/")
        .pop();

    if (!whatsappNumber || whatsappNumber.includes("X")) {
        alert("Please add the business WhatsApp number first.");
        return;
    }

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const customerEmail =
        document.getElementById("customer-email").value.trim();

    const deliveryAddress =
        document.getElementById("delivery-address").value.trim();

    const deliveryLocation =
        document.getElementById("delivery-location").value.trim();

    const orderNote =
        document.getElementById("order-note").value.trim();

    const orderItems = cart.map(item =>
        `${item.name} (${item.size}) x ${item.quantity} - ${formatPrice(item.price * item.quantity)}`
    ).join("\n");

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const message = `
Hello Annie's Aurevia! I'd like to place an order.

CUSTOMER DETAILS
Name: ${customerName}
Phone: ${customerPhone}
Email: ${customerEmail || "Not provided"}

DELIVERY DETAILS
Address: ${deliveryAddress}
City / Area: ${deliveryLocation}
Additional instructions: ${orderNote || "None"}

ORDER DETAILS
${orderItems}

Product Subtotal: ${formatPrice(subtotal)}
Delivery Fee: Awaiting confirmation

Please confirm my order, delivery fee and final payment amount. I will make the transfer after confirmation and send my payment receipt in this chat.

Thank you!
    `;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    closeCheckout();
});

/* =================================
   MAIN NAVIGATION FILTERS
================================= */

const navFilterLinks = document.querySelectorAll(
    "[data-nav-filter]"
);

navFilterLinks.forEach(link => {
    link.addEventListener("click", () => {
        currentCategory = link.dataset.navFilter;
        renderProducts();

        document.querySelectorAll(".category-nav a").forEach(navLink => {
            navLink.classList.remove("active");
        });

        link.classList.add("active");
    });
});
/* =================================
   CONTACT FORM - WHATSAPP
================================= */

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const whatsappLink = document.getElementById("whatsapp-contact");
    const whatsappNumber = whatsappLink.href.split("/").pop();

    if (whatsappNumber === "234XXXXXXXXXX") {
        alert("Please add the business WhatsApp number first.");
        return;
    }

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    const whatsappMessage = `
Hello Annie's Aurevia!

Name: ${name}
Email: ${email || "Not provided"}

Enquiry:
${message}
    `;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
});