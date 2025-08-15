import { useParams } from "react-router-dom";
import products from "../data";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="container">
      <img src={product.image} alt={product.name} style={{ maxWidth: "300px" }} />
      <h1>{product.name}</h1>
      <p>Price: ${product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

