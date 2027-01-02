const products = [
    {
        productId: "COF001",
        name: "Classic Cappuccino",
        image: "images/cappuccino.jpg",
        description:
            "Rich espresso topped with steamed milk and a delicate layer of milk foam.",
        price: 38.0,
        currency: "ZAR",
        category: "Coffee",
        available: true
    },
    {
        productId: "COF002",
        name: "Vanilla Latte",
        image: "images/vanilla-latte.jpg",
        description:
            "Smooth espresso blended with steamed milk and a hint of vanilla sweetness.",
        price: 45.0,
        currency: "ZAR",
        category: "Coffee",
        available: true
    },
    {
        productId: "COF003",
        name: "Americano",
        image: "images/americano.jpg",
        description:
            "A bold espresso diluted with hot water for a smooth and balanced coffee.",
        price: 32.0,
        currency: "ZAR",
        category: "Coffee",
        available: true
    },
    {
        productId: "TEA001",
        name: "English Breakfast Tea",
        image: "images/english-breakfast.jpg",
        description:
            "A traditional black tea with a full-bodied flavour and refreshing finish.",
        price: 28.0,
        currency: "ZAR",
        category: "Tea",
        available: true
    },
    {
        productId: "TEA002",
        name: "Chamomile Herbal Tea",
        image: "images/chamomile-tea.jpg",
        description:
            "A gentle caffeine-free herbal infusion with delicate floral notes.",
        price: 30.0,
        currency: "ZAR",
        category: "Tea",
        available: false
    },
    {
        productId: "PAS001",
        name: "Butter Croissant",
        image: "images/croissant.jpg",
        description: "A golden, flaky pastry baked with layers of rich butter.",
        price: 32.0,
        currency: "ZAR",
        category: "Pastries",
        available: true
    },
    {
        productId: "PAS002",
        name: "Blueberry Muffin",
        image: "images/blueberry-muffin.jpg",
        description:
            "A soft, freshly baked muffin filled with juicy blueberries.",
        price: 35.0,
        currency: "ZAR",
        category: "Pastries",
        available: true
    },
    {
        productId: "PAS003",
        name: "Chocolate Danish",
        image: "images/chocolate-danish.jpg",
        description:
            "A buttery, flaky Danish pastry filled with smooth chocolate.",
        price: 40.0,
        currency: "ZAR",
        category: "Pastries",
        available: true
    }
];

const menuProducts = document.querySelector(".menu-products");

const menuFilters = document.querySelector(".menu-filters");

// RENDER PRODUCTS
function renderProducts(productsToRender) {
    let productCard = "";

    for (let i = 0; i < productsToRender.length; i++) {
        const product = productsToRender[i];

        let availabilityLabel;

        if (product.available === true) {
            availabilityLabel = "Available";
        } else {
            availabilityLabel = "Currently unavailable";
        }

        productCard += `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="product-price">R${product.price}</p>      
      <p class="product-availability ${product.available ? "available" : "unavailable"}">
        ${availabilityLabel}
      </p>
      <p class="product-description">${product.description}</p>    
    </article>
  `;
    }

    menuProducts.innerHTML = productCard;
}

renderProducts(products);

// FILTER PRODUCTS
function filterProducts(selectedCategory) {
    if (selectedCategory === "All") {
        return products;
    }

    return products.filter(product => product.category === selectedCategory);
}

// HANDLE CATEGORY SELECTION
let selectedCategory = "All";

menuFilters.addEventListener("click", event => {
    const clickedButton = event.target.closest("[data-category]");

    if (!clickedButton) {
        return;
    }

    selectedCategory = clickedButton.dataset.category;

    const categoryButtons = menuFilters.querySelectorAll("[data-category]");

    for (let i = 0; i < categoryButtons.length; i++) {
        if (categoryButtons[i] === clickedButton) {
            categoryButtons[i].setAttribute("aria-pressed", "true");
        } else {
            categoryButtons[i].setAttribute("aria-pressed", "false");
        }
    }

    renderProducts(filterProducts(selectedCategory));
});
