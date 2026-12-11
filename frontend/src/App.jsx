import {Routes , Route} from "react-router-dom"
import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import ProductsPage from "./pages/ProductPage"


const App = () =>  {
  return (
    <div>
      <div>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<RegisterPage />} />
          <Route path="/product" element={<ProductsPage />} />
        </Routes>
      </div>
    </div>
  )
}


export default App;