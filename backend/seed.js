const mongoose = require("mongoose");

// Connect to MongoDB (consistent DB name)
mongoose
    .connect("mongodb://127.0.0.1:27017/productDB", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.error(err));

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
});

const Product = mongoose.model("Product", productSchema);

const products = [
    { name: "Laptop", price: 50000, category: "Electronics" },
    { name: "Mobile Phone", price: 20000, category: "Electronics" },
    { name: "Desk Chair", price: 4000, category: "Furniture" },
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
];

async function seedProducts() {
    try {
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log("✅ Products inserted successfully!");
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.connection.close(); // only close after all ops finish
        console.log("🔒 MongoDB Connection Closed");
    }
}

seedProducts();
