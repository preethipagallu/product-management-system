import React, { useState } from 'react';
import axios from 'axios';

function AddProductForm({ onAdd }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !price) return alert("Fill both fields");

        try {
            const res = await axios.post('http://localhost:5000/api/products', { name, price });
            onAdd(res.data); // update parent list
            setName('');
            setPrice('');
        } catch (err) {
            console.error(err);
            alert("Error adding product");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />
            <button type="submit">Add Product</button>
        </form>
    );
}

export default AddProductForm;
