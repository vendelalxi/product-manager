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
    const { product_name, price, sku, description } = req.body;

    const result = db.prepare(`
        INSERT INTO products (product_name, price, sku, description)
        VALUES (?, ?, ?, ?)
        `).run(product_name, price, sku, description ?? null);

        res.status(201).json({
            id: result.lastInsertRowid,
            product_name,
            price,
            sku,
            description: description ?? null
        });
});

// LISTEN
app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});