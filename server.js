import express from "express";
import db from "./database.js";

// SERVER
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// GET PRODUCTS
app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products);
});

// POST PRODUCTS
app.post("/api/products", (req, res) => {
    const { productName, price, sku, category, description } = req.body;

    try {
        const result = db.prepare(`
        INSERT INTO products (product_name, price, sku, category, description)
        VALUES (?, ?, ?, ?, ?)
        `).run(productName, price, sku, category, description ?? null);

        res.status(201).json({
            id: result.lastInsertRowid,
            productName,
            price,
            sku,
            category,
            description: description ?? null
        });

    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                error: "SKU måste vara unikt."
            });
        }
        console.error(error);

        res.status(500).json({
            error: "Produkten kunde inte läggas till."
        });
    }
});

// DELETE PRODUCTS
app.delete("/api/products/:id", (req, res) => {
    const deleteProduct = db.prepare(
        "DELETE FROM products WHERE id = ?"
    );

    const result = deleteProduct.run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Produkten hittades inte."
        });
    }

    res.status(204).send();
});

// LISTEN
app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});