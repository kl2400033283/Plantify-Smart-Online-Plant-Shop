import React from "react";
import Header from "../components/Header";
import { useSelector, useDispatch } from "react-redux";
import { increase, decrease, deleteItem } from "../slices/cartSlice";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { items, totalAmount, totalQuantity } = useSelector((s) => s.cart);
  const dispatch = useDispatch();

  return (
    <>
      <Header />
      <div className="cart">
        <h2>Your Cart ({totalQuantity} items)</h2>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <div className="buttons">
                  <button onClick={() => dispatch(decrease(item.id))}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(increase(item.id))}>+</button>
                  <button onClick={() => dispatch(deleteItem(item.id))}>Delete</button>
                </div>
              </div>
            </div>
          ))
        )}
        <h3>Total: ₹{totalAmount}</h3>
        <button onClick={() => alert("Coming Soon!")}>Checkout</button>
        <Link to="/products"><button>Continue Shopping</button></Link>
      </div>
    </>
  );
};

export default CartPage;
