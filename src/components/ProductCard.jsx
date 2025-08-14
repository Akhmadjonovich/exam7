import { useDispatch, useSelector } from "react-redux";
import { addToCart, incrementQty, decrementQty } from "../app/features/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItem = useSelector(state =>
    state.cart.items.find(item => item.id === product.id)
  );

  return (
    <div className="carts_wrap" >
        
      <div className="carts" >
        <div className="product-card">
          <img src={product.image.desktop} alt={product.name} />
          <h4>{product.category}</h4>
          <h3>{product.name}</h3>
          <p>${product.price.toFixed(2)}</p>

          {cartItem ? (
            <div className="qty-control">
              <button onClick={() => dispatch(decrementQty(product.id))}>-</button>
              <span>{cartItem.qty}</span>
              <button onClick={() => dispatch(incrementQty(product.id))}>+</button>
            </div>
          ) : (
            <button onClick={() => dispatch(addToCart(product))} className="add-btn">
              <img src="/images/icon-add-to-cart.svg" alt="cart" /> Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
