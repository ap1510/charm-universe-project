import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import CharmUniverse from "./pages/CharmUniverse";
import SavoirFaire from "./pages/SavoirFaire";
import GardenOfLuck from "./pages/GardenOfLuck";
import Register from "./pages/Register";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/charm-universe" element={<CharmUniverse />} />
          <Route path="/savoir-faire" element={<SavoirFaire />} />
          <Route path="/garden-of-luck" element={<GardenOfLuck />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Layout>
    </>
  );
}
