import React, { useEffect, useState } from "react";

function ProductsList() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/products")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setProducts(data);   // ✅ must be array
                } else {
                    console.error("Backend did not return an array:", data);
                    setProducts([]);
                }
            })
            .catch((err) => console.error("Fetch error:", err));
    }, []);

    return (
        <div>
            <h2>Available Products</h2>
            <ul>
                {products.map((p) => (
                    <li key={p.id}>
                        {p.name} - ₹{p.price}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ProductsList;
