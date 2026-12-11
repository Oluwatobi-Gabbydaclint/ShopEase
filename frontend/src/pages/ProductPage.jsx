import { useEffect, useState } from "react";
import api from "../lib/axios";
import ProductCard from "../components/productCard";
import Header from "../components/header";
import Footer from "../components/footer";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("")

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/product");

        setProducts(response.data.product);
      } catch (error) {
        console.error("Error fetching products:", error);
        console.log("Backend response:", error.response?.data);
        console.log("Status code:", error.response?.status);
      }
    };

    fetchProducts();
  }, []);


  useEffect(() => {
    const fetchName = async () => {
      try {
        const response = await api.get("/profile");

        setName(response.data.user);
      } catch (error) {
        console.error("Error fetching Name:", error);
        console.log("Backend response:", error.response?.data);
        console.log("Status code:", error.response?.status);
      }
    };

    fetchName();
  }, []);


  return (
    <div>
      <div className="flex flex-row">

      <div className="text-3xl font-bold pt-14 pl-14 rounded-full border-7">
      
        <p className="text-2xl"> Welcome, <br /> <br /> </p>  
        <p className="text-6xl font-bold text-blue-800 pb-8">  {name.full_name} </p>
         
      </div>

      <Header />
      </div>
    
    
    
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6 w-full">

          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}

        </div>
      <Footer />

    </div>
  );
};

export default ProductsPage;