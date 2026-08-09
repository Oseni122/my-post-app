import "./App.css";
import {
  BrowserRouter,
  Router,
  Routes,
  Route,
  Link
}from "react-router-dom";
import Home from "./pages/home";
import Product from "./pages/product";
import ProductDetails from "./pages/productdetails";
import About from "./pages/AboutMe";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar">
        <Link to="/">Home</Link>{" | "}
        <Link to="/products">Products</Link>{" | "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Product />} />

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />
        <Route path="/about" element={<About />} />

      </Routes>
    </BrowserRouter>
  );
}
export default App;