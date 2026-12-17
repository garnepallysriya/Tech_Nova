const products = [
    {
        name: "Classic Summer Dress",
        category: "Women",
        price: 1299,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
    },
    {
        name: "Casual Men's Shirt",
        category: "Men",
        price: 899,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
    },
    {
        name: "Elegant Handbag",
        category: "Accessories",
        price: 1599,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        name: "Stylish Sneakers",
        category: "Footwear",
        price: 1999,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        name: "Beauty Essentials",
        category: "Beauty",
        price: 699,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
    },
    {
        name: "Trendy Kids Wear",
        category: "Kids",
        price: 799,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600"
    },
    {
        name: "Women's Casual Top",
        category: "Women",
        price: 599,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600"
    },
    {
        name: "Men's Casual Shoes",
        category: "Footwear",
        price: 1499,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    }
];

const productGrid = document.getElementById("productGrid");

function displayProducts(items) {
    productGrid.innerHTML = "";

    if (items.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <div class="product-bottom">
                    <strong>₹${product.price}</strong>
                    <span>⭐ ${product.rating}</span>
                </div>
                <button class="add-cart">Add to Cart</button>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// Search products
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
});

// Show all products initially
displayProducts(products);