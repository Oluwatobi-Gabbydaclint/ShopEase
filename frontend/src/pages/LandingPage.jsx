import { Link} from "react-router-dom";
const LandingPage = () => {

return (
  <div>
<div className="bg-[#f1efff] hero  min-h-screen">
  <div className="hero-content text-center">
    <div className="max-w-md">
      <h1 className="text-4xl font-bold">Welcome to ShopEase </h1>
      <p className="py-6">
       This is an ecommerce application that allows you to buy your gadgets and accessories with ease.
      </p>
      <Link to={"/auth"} className="btn btn-primary">Get Started</Link>
    </div>
  </div>
</div>  </div>
 
)


}
export default LandingPage;



/* 



<h3>Home</h3>
      <h3>Products</h3>
      <h3>Contact Us</h3>


      page

      grid grid-cols-2 bg-[#F5F3FF] min-h-screen gap-x-7 gap-y-7 sm:grid-cols-3 lg:grid-cols-4  pl-12

*/