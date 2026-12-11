
const products = require("../src/data/products.json");

const API_URL =
    "https://6b1954f2024dcaf4a4c223ab.mockapi.io/products";

async function seedProducts() {
    try {
        const checkResponse = await fetch(API_URL);

        if (!checkResponse.ok) {
            throw new Error("Error connecting to the API!");
        }

        const existingProducts = await checkResponse.json();

        if (existingProducts.length > 0) {
            console.log("API already contains products.");
            console.log("No new products were added.");
            return;
        }

        for (const product of products) {
            const normalizedProduct = {
                ...product,

                category: Array.isArray(product.category)
                    ? product.category.join(", ")
                    : product.category,

                priceMax: product.priceMax ?? 0,
                oldPrice: product.oldPrice ?? 0,
            };

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(normalizedProduct),
            });

            if (!response.ok) {
                throw new Error(`Failed to add: ${product.name}`);
            }

            const result = await response.json();

            console.log(`Added: ${result.name}`);
        }

        console.log("All products added successfully!");
    } catch (error) {
        console.error("Error:", error.message);
    }
}

seedProducts();
