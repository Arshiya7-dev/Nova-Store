
const products = require("../src/data/shopOnlyProducts.json");

const API_URL =
    "https://6b1954f2024dcaf4a4c223ab.mockapi.io/products";

async function seedShopOnlyProducts() {
    try {
        const getResponse = await fetch(API_URL);

        if (!getResponse.ok) {
            throw new Error("Error retrieving products from the API!");
        }

        const existingProducts = await getResponse.json();

        console.log(`Existing products: ${existingProducts.length}`);

        for (const product of products) {
            const alreadyExists = existingProducts.some(
                (item) =>
                    item.slug === product.slug ||
                    item.name === product.name
            );

            if (alreadyExists) {
                console.log(`Skipped (already exists): ${product.name}`);
                continue;
            }

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(product),
            });

            if (!response.ok) {
                throw new Error(`Failed to add: ${product.name}`);
            }

            const result = await response.json();

            console.log(`Added: ${result.name}`);
        }

        const finalResponse = await fetch(API_URL);

        if (!finalResponse.ok) {
            throw new Error("Error during final product review!");
        }

        const finalProducts = await finalResponse.json();

        console.log("--------------------------------");
        console.log(`Total products: ${finalProducts.length}`);
        console.log("Shop-only seeding completed!");
    } catch (error) {
        console.error("Error:", error.message);
    }
}

seedShopOnlyProducts();
