import React, { useState } from 'react';
import './App.css';

const productsData = [
  { id: 1, name: 'Sneakers', price: 80 },
  { id: 2, name: 'Backpack', price: 50 },
  { id: 3, name: 'Headphones', price: 120 }
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="App">
      <h1>QuickShop Demo</h1>

      <h2>Products</h2>
      <div className="products">
        {productsData.map((product) => (
          <div key={product.id} className="product">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>Shopping Cart ({cart.length})</h2>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
