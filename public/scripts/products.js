// POST product
const productForm = document.querySelector("#productForm");

productForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const product = {
        productName: document.querySelector("#productName").value,
        price: Number(document.querySelector("#price").value),
        sku: document.querySelector("#sku").value,
        description: document.querySelector("#description").value
    };

    try {
        const response = await fetch("/api/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Produkten kunde inte läggas till.");
        }

        alert ("Produkt tillagd.");
        productForm.reset();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});

// GET products
const getProducts = async () => {
    const response = await fetch("/api/products");
    const products = await response.json();

    const tableBody = document.querySelector("#product-table tbody");

    products.forEach(product => {
        console.log(product);
        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${product.product_name}</td>
        <td>${product.sku}</td>
        <td>${product.price}</td>
        `;

        tableBody.appendChild(row);
    });
};

getProducts();