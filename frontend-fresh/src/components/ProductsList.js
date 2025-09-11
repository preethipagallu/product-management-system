import React, { useState, useEffect } from "react";
import axios from "axios";

const ProductsList = () => {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/products");
            setProducts(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddProduct = async () => {
        if (!name.trim()) {
            alert("Product name is required");
            return;
        }
        if (isNaN(price) || Number(price) <= 0) {
            alert("Price must be a valid number");
            return;
        }

        const newProduct = {
            name,
            price: Number(price),
            image: `/images/${name.toLowerCase()}.jpg` // Ensure the image exists in public/images
        };

        try {
            const res = await axios.post("http://localhost:5000/api/products", newProduct);
            setProducts([...products, res.data]);
            setName("");
            setPrice("");
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/products/${id}`);
            setProducts(products.filter((p) => p.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    const handleEdit = (product) => {
        setEditId(product.id);
        setName(product.name);
        setPrice(product.price);
    };

    const handleUpdate = async () => {
        if (!name.trim()) {
            alert("Product name is required");
            return;
        }
        if (isNaN(price) || Number(price) <= 0) {
            alert("Price must be a valid number");
            return;
        }

        try {
            const res = await axios.put(`http://localhost:5000/api/products/${editId}`, {
                name,
                price: Number(price)
            });
            setProducts(products.map(p => (p.id === editId ? res.data : p)));
            setEditId(null);
            setName("");
            setPrice("");
        } catch (error) {
            console.error(error);
        }
    };

    // Sorting
    let displayedProducts = [...products];
    if (sortOrder === "asc") displayedProducts.sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") displayedProducts.sort((a, b) => b.price - a.price);

    // Searching
    displayedProducts = displayedProducts.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>Product Management System</h1>

            {/* Add / Edit Product Form */}
            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Product name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }}
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }}
                />
                {editId ? (
                    <button onClick={handleUpdate}>Update Product</button>
                ) : (
                    <button onClick={handleAddProduct}>Add Product</button>
                )}
            </div>

            {/* Search & Sort */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", flexWrap: "wrap" }}>
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ padding: "6px", width: "220px", borderRadius: "5px", border: "1px solid #ccc" }}
                />
                <div>
                    <button onClick={() => setSortOrder("asc")} style={{ marginRight: "5px" }}>Sort: Low → High</button>
                    <button onClick={() => setSortOrder("desc")}>Sort: High → Low</button>
                </div>
            </div>

            {/* Product List */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "15px" }}>
                {displayedProducts.map((product) => (
                    <div key={product.id} style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "10px", textAlign: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.2)" }}>
                        <img src={product.image} alt={product.name} style={{ width: "150px", height: "150px", objectFit: "cover", marginBottom: "10px" }} />
                        <h3>{product.name}</h3>
                        <p>₹{product.price}</p>
                        <button onClick={() => handleEdit(product)} style={{ marginRight: "5px" }}>Edit</button>
                        <button onClick={() => handleDelete(product.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductsList;
