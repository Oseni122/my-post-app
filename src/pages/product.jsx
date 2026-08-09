import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  if (loading) {
    return <h1 className="loading">Loading products...</h1>;
  }

  if (error) {
    return <h1 className="error">{error}</h1>;
  }

 return (
  <div className="products-page">

    <h1>Products</h1>

    <div className="product-grid">

      {products.map((product) => (

        <div className="product-card" key={product.id}>

          <img
            src={product.thumbnail}
            alt={product.title}
          />

          <h2>{product.title}</h2>

          <p>${product.price}</p>

          <Link to={`/products/${product.id}`}>
            View Product
          </Link>

        </div>

      ))}

    </div>

  </div>
);
}

export default Product;