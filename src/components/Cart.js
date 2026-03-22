import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div className="product-grid">
          {cart.map(item => (
            <div key={item.id} className="product-card">

              {/* 🔥 IMAGE ADDED */}
              <img src={item.image} alt={item.title} />

              <h4>{item.title}</h4>
              <p className="price">${item.price}</p>

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;