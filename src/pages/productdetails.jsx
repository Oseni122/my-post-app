import{useEffect,useState,}from"react";
import{useParams, useNavigate,}from "react-router-dom";
function ProductDetails(){
    const {id}=useParams();
    const[product,setProduct]=useState(null);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate= useNavigate();
    useEffect(()=> {
    async function getProductDetail() {
     try {
        const response= await fetch(`https://dummyjson.com/products/${id}`);
        const data= await response.json();
        setProduct(data);
     }
         catch(error){
            setError("failed to load products details");
         }finally {
            setLoading(false);
         }
        }
       getProductDetail();
    },[id]);
           if (loading){
        return <h1>loading Details</h1>;
    }
    if (error){
        return <h1>{error}</h1>;
    }
  return (
  <div className="product-details">
    <img
      src={product.thumbnail}
      alt={product.title}
    />

    <h1>{product.title}</h1>

    <p className="price">
      ${product.price}
    </p>

    <p>{product.description}</p>

    <button
      className="back-button"
      onClick={() => navigate("/products")}
    >
      Back to Products
    </button>
  </div>
);
}
export default ProductDetails;
        
    