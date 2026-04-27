import { Box } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import CartDrawer from "./components/CartDrawer";
import CartPage from "./pages/CartPage";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";

export default function App() {
  return (
    <Box minH="100vh" bg="surface.canvas">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:handle" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <CartDrawer />
    </Box>
  );
}
