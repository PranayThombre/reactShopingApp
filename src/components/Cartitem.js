import React from "react";
import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { remove } from "../redux/slices/CardSlice";
import { toast } from "react-hot-toast";
import './Carditem.css'

const Cartitem = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.error("Item removed Successfully");
  };

  return (
    <div className="cart-item">
      <img className="cart-image" src={item.image} alt={item.title} />
      <div className="cart-title">{item.title}</div>
      <div className="cart-description">{item.description}</div>
      <div className="cart-price">${item.price}</div>
      <button className="cart-delete-btn" onClick={removeFromCart}>
        <MdDelete /> Remove
      </button>
    </div>
  );
};

export default Cartitem;
