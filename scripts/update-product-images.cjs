
const products = require("../src/data/products.json");

const API_URL =
    "https://6b1954f2024dcaf4a4c223ab.mockapi.io/products";

async function updateProductImages() {
    try {
        const getResponse = await fetch(API_URL);

        if (!getResponse.ok) {
            throw new Error("Error retrieving products from the API!");
        }

        const existingProducts = await getResponse.json();

        const updates = existingProducts.map((apiProduct) => {
            const localProduct = products.find(
                (product) =>
                    product.slug === apiProduct.slug ||
                    product.name === apiProduct.name
            );

            if (!localProduct) {
                throw new Error(
                    `Product not found locally: ${apiProduct.name}`
                );
            }

            if (!localProduct.image.endsWith(".PNG")) {
                throw new Error(
                    `Image extension is incorrect: ${localProduct.name}`
                );
            }

            return {
                id: apiProduct.id,
                name: apiProduct.name,
                image: localProduct.image,
                currentData: apiProduct,
            };
        });

        console.log(`Found ${updates.length} products.`);

        for (const product of updates) {
            const { id, image, currentData } = product;

            const { id: oldId, ...dataToUpdate } = currentData;

            const response = await fetch(
                `${API_URL}/${encodeURIComponent(id)}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        ...dataToUpdate,
                        image,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Failed to update image: ${product.name}`
                );
            }

            console.log(`Updated: ${product.name}`);
        }

        console.log("All product images updated successfully!");
    } catch (error) {
        console.error("Error:", error.message);
    }
}

updateProductImages();
