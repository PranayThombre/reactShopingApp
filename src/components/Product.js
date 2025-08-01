import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { add, remove } from "../redux/slices/CardSlice";
import "./Product.css";

const Product = ({ post }) => {
  const { cart = [] } = useSelector((state) => state);
  const dispatch = useDispatch();

  const addtoCart = () => {
    dispatch(add(post));
    toast.success("Item Added Sucessfully");
  };

  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Item Removed Sucessfully");
  };

  return (
    <div className="product-card">
      <img className="product-image" src={post.image} alt={post.title} />

      <p className="product-title">{post.title}</p>
      <p className="product-description">{post.description}</p>
      <p className="product-price">${post.price}</p>

      {cart.some((p) => p.id === post.id) ? (
        <button className="remove-btn" onClick={removeFromCart}>
          Remove from Cart
        </button>
      ) : (
        <button className="cart-btn" onClick={addtoCart}>
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default Product;
