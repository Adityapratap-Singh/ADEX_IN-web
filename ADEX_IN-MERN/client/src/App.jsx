import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";

export default function App() {
  const location = useLocation();
  useEffect(() => {
    document.title = "ADEX-IN — See Differently. Build Differently.";
    document.querySelector('meta[name="description"]')?.setAttribute("content",
      "ADEX-IN is a technology and innovation platform building products that empower people with disabilities around the world.");
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="*" element={<main className="container not-found"><h1>Page not found</h1><Link to="/">Return to ADEX-IN</Link></main>} />
  </Routes>;
}
