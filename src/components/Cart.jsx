import { useSelector, useDispatch } from "react-redux";
import { incrementQty, decrementQty } from "../app/features/cartSlice";
import { useState } from "react";
import Modal from "./Modal";

export default function Cart() {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>Your Cart ({items.length})</h2>
      {items.length === 0 && <p>No items yet</p>}
      {items.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>
          <div>
            <button onClick={() => dispatch(decrementQty(item.id))}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
          </div>
          <span>${(item.price * item.qty).toFixed(2)}</span>
        </div>
      ))}
      {items.length > 0 && (
        <>
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={() => setShowModal(true)}>Confirm Order</button>
        </>
      )}
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
}
