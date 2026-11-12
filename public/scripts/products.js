let products = [];

// POST product
const productForm = document.querySelector("#productForm");

productForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const product = {
        productName: document.querySelector("#productName").value,
        price: Number(document.querySelector("#price").value),
        sku: document.querySelector("#sku").value,
        category: document.querySelector("#category").value,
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

        if (response.status !== 201) {
            const result = await response.json();
            console.log("POST error:", result);
            throw new Error(result.error || "Produkten kunde inte läggas till.");
        }

        await getProducts();
        productForm.reset();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});

// GET products
const getProducts = async () => {
    const response = await fetch("/api/products");
    products = await response.json();
    renderProducts(products);
};

// Render products
const renderProducts = (productsToRender) => {
    const tableBody = document.querySelector("#product-table tbody");

    tableBody.innerHTML = "";

    productsToRender.forEach(product => {
        const row = document.createElement("tr");
        row.classList.add("even:bg-white", "odd:bg-[#DDDDEB]");
        row.classList.add("cursor-pointer");

        row.innerHTML = `
        <td class="py-1 px-2 border border-[2px] border-[#A7A7B8]">${product.product_name}</td>
        <td class="py-1 px-2 border border-[2px] border-[#A7A7B8]">${product.sku}</td>
        <td class="py-1 px-2 border border-[2px] border-[#A7A7B8]">${product.category}</td>
        <td class="py-1 px-2 border border-[2px] border-[#A7A7B8]">${product.price} kr</td>
        <td class="py-1 px-2 border border-[2px] border-[#A7A7B8]">
        <button type="button" data-id="${product.id}" class="delete-button flex items-center justify-center cursor-pointer w-full">
        <svg width="25px" height="25px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 3L21 21M18 6L17.6 12M17.2498 17.2527L17.1991 18.0129C17.129 19.065 17.0939 19.5911 16.8667 19.99C16.6666 20.3412 16.3648 20.6235 16.0011 20.7998C15.588 21 15.0607 21 14.0062 21H9.99377C8.93927 21 8.41202 21 7.99889 20.7998C7.63517 20.6235 7.33339 20.3412 7.13332 19.99C6.90607 19.5911 6.871 19.065 6.80086 18.0129L6 6H4M16 6L15.4559 4.36754C15.1837 3.55086 14.4194 3 13.5585 3H10.4416C9.94243 3 9.47576 3.18519 9.11865 3.5M11.6133 6H20M14 14V17M10 10V17" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</button></td>
        `;

        // DELETE product
        const deleteButton = row.querySelector(".delete-button");

        deleteButton.addEventListener("click", async (event) => {
            event.stopPropagation();
            try {
                const id = deleteButton.dataset.id;

                const response = await fetch(`/api/products/${id}`, {
                    method: "DELETE"
                });

                if (response.status !== 204) {
                    throw new Error("Produkten kunde inte raderas.");
                }

                row.remove();

            } catch (error) {
                console.error(error);
                alert(error.message);
            }
        });

        // Open dialog
        row.addEventListener("click", () => {
            const dialog = document.querySelector("#productDialog");

            document.querySelector("#dialogTitle").textContent = product.product_name;
            document.querySelector("#dialogPrice").textContent = `${product.price} kr`;
            document.querySelector("#dialogSku").textContent = product.sku;
            document.querySelector("#dialogCategory").textContent = product.category;
            document.querySelector("#dialogDescription").textContent = product.description;

            dialog.showModal();
        });

        tableBody.appendChild(row);
    });
};

// Close dialog
const productDialog = document.querySelector("#productDialog");
const closeDialog = document.querySelector("#closeDialog");

closeDialog.addEventListener("click", () => {
    productDialog.close();
});

getProducts();

// SEARCH PRODUCTS
const searchInput = document.getElementById("search");

const filterProducts = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product =>
        product.product_name.toLowerCase().includes(searchTerm)
    );

    renderProducts(filteredProducts);
};

searchInput.addEventListener("input", filterProducts);
searchInput.closest("form").addEventListener("submit", (event) => {
    event.preventDefault();
    filterProducts();
    searchInput.blur();
});