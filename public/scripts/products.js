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