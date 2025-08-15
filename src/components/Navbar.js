import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h1>Fashion Store</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </div>
    </nav>
  );
}
