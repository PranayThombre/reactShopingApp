import React, { useEffect, useState } from "react";
import Cartitem from "../components/Cartitem";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="cart-container">
      {cart.length > 0 ? (
        <div className="cart-items-summary-wrapper">
          
          <div className="cart-items">
            {cart.map((item, index) => (
              <Cartitem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          
          <div className="cart-summary">
            <h2>Your Cart Summary</h2>
            <p>Total Items: <strong>{cart.length}</strong></p>
            <p className="Total">Total Amount: <strong className="green">${totalAmount.toFixed(2)}</strong></p>
            <button className="checkout-btn">Checkout Now</button>
          </div>
        </div>
      ) : (
        <div className="empty-cart">
          <h1>No Items Found</h1>
          <Link to={"/"}>
            <button>Shop Now</button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
