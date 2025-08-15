import products from "../data";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div className="container grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
