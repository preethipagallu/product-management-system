const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let products = [
    { id: 1, name: "Laptop", price: 50000, image: process.env.PUBLIC_URL + "/images/laptop.jpeg" },
    { id: 2, name: "Mobile", price: 20000, image: process.env.PUBLIC_URL + "/images/mobile.jpeg" },
    { id: 3, name: "Headphones", price: 2000, image: process.env.PUBLIC_URL + "/images/headphones.jpeg" },
    { id: 4, name: "Smartwatch", price: 7000, image: process.env.PUBLIC_URL + "/images/smartwatch.jpeg" },
    { id: 5, name: "Tablet", price: 25000, image: process.env.PUBLIC_URL + "/images/tablet.jpeg" }
];


// ✅ GET products
app.get('/api/products', (req, res) => {
    res.json(products);   // must return array
});

// ✅ POST new product
app.post('/api/products', (req, res) => {
    const { name, price } = req.body;
    const newProduct = {
        id: products.length + 1,
        name,
        price: Number(price)
    };
    products.push(newProduct);
    res.json(newProduct);
});

// ✅ PUT update product
app.put('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const { name, price } = req.body;

    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    products[productIndex] = {
        ...products[productIndex],
        name,
        price: Number(price)
    };

    res.json(products[productIndex]);
});

// ✅ DELETE product
app.delete('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    const deletedProduct = products.splice(productIndex, 1);
    res.json(deletedProduct[0]);
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
