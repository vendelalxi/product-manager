let products = [];
const searchInput = document.getElementById("search");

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

    if (!response.ok) {
        throw new Error("Kunde inte hämta produkterna.");
    }

    products = await response.json();
    renderProducts(products);
};

// Create table cell
const createCell = (content) => {
    const cell = document.createElement("td");
    cell.classList.add("py-1", "px-2", "border", "border-[2px]", "border-[#A7A7B8]");
    cell.textContent = content;
    return cell;
};

// Render products
const renderProducts = (productsToRender) => {
    const tableBody = document.querySelector("#product-table tbody");

    tableBody.innerHTML = "";

    productsToRender.forEach(product => {
        const row = document.createElement("tr");
        row.classList.add("even:bg-white", "odd:bg-[#DDDDEB]", "cursor-pointer");

        row.append(
            createCell(product.product_name),
            createCell(product.sku),
            createCell(product.category),
            createCell(`${product.price} kr`)
        );

        const deleteCell = createCell("");
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.dataset.id = product.id;
        deleteButton.classList.add("flex", "items-center", "justify-center", "cursor-pointer", "w-full");

        const icon = document.createElement("img");
        icon.src = "/images/delete.svg";
        icon.alt = "Radera produkt";
        icon.width = 25;
        icon.height = 25;

        deleteButton.appendChild(icon);
        deleteCell.appendChild(deleteButton);
        row.appendChild(deleteCell);

        // DELETE product
        deleteButton.addEventListener("click", async (event) => {
            event.stopPropagation();
            try {
                const id = deleteButton.dataset.id;
                const response = await fetch(`/api/products/${id}`, {
                    method: "DELETE"
                });

                if (response.status !== 204) {
                    throw new Error(result.error || "Produkten kunde inte raderas.");
                }

                products = products.filter(product => product.id !== Number(id));
                updateProductTable();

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

// Update product table
const updateProductTable = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filteredProducts = products.filter(product =>
        product.product_name.toLowerCase().includes(searchTerm)
    );

    renderProducts(filteredProducts);
};

// Close dialog
const productDialog = document.querySelector("#productDialog");
const closeDialog = document.querySelector("#closeDialog");

closeDialog.addEventListener("click", () => {
    productDialog.close();
});

getProducts().catch(error => {
    console.error(error);
    alert(error.message);
});

// SEARCH PRODUCTS
searchInput.addEventListener("input", updateProductTable);
searchInput.closest("form").addEventListener("submit", (event) => {
    event.preventDefault();
    updateProductTable();
    searchInput.blur();
});