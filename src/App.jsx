import Products from "./components/Products";
import Cart from "./components/Cart";

export default function App() {
  return (
    <div className="container" >
      <h1>Deserts</h1>
      <Products />
      <Cart />
    </div>
  );
}
