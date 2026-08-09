import{useNavigate}from "react-router-dom";
function Home() {
  const navigate=useNavigate();
  return (
    <div className="home-page">
      <div className="home-content">
        <p>
          Discover amazing products at great prices.
          Find everything you need in one place.
        </p>
 <button
      className="home-button"
      onClick={() => navigate("/products")}
       >
      Shop Products
    </button>
       { /*<a href="/products" className="home-button">
          Shop Products
        </a>*/}
      </div>
    </div>
  );
}

export default Home;