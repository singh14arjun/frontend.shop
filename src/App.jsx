import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ShopProvider } from "./context/StoreContext";
import AnnouncementHeader from "./components/layout/AnnounmentHeader";
import Navbar from "./components/layout/Navbar";
import HomePage from "./pages/HomePage";
import Footer from "./components/layout/Footer";
import CategoryGrid from "./components/home/CategoryGrid";
import AboutUs from "./pages/AboutUs";
import FeateuredProducts from "./components/home/FeaturedProducts";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <div className="min-h-screen ">
          <AnnouncementHeader />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/categories" element={<CategoryGrid />} />
              <Route
                path="/featured-products"
                element={<FeateuredProducts />}
              />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ShopProvider>
  );
}

export default App;
