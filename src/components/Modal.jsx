import { useDispatch } from "react-redux";
import { clearCart } from "../app/features/cartSlice";

export default function Modal({ onClose }) {
  const dispatch = useDispatch();

  const handleNewOrder = () => {
    dispatch(clearCart());
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Order Confirmed ✅</h2>
        <p>Your items will be delivered soon!</p>
        <button onClick={handleNewOrder}>Start New Order</button>
      </div>
    </div>
  );
}
