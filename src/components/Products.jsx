import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://json-api.uz/api/project/dessertss/desserts")
      .then(res => res.json())
      .then(data => setProducts(data.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="products" style={{display: "flex", flexWrap: "wrap"}}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
