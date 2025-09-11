import React from "react";
import ProductsList from "./components/ProductsList";
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Product Management System</h1>
      </header>
      <ProductsList />
    </div>
  );
}

export default App;
