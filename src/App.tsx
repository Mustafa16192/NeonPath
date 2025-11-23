import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Landing } from "./pages/Landing";
import { ToursPage } from "./pages/ToursPage";
import { TourDetailPage } from "./pages/TourDetailPage";
import { tours } from "./data/tours";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Landing tours={tours} />} />
        <Route path="/tours" element={<ToursPage tours={tours} />} />
        <Route path="/tours/:slug" element={<TourDetailPage tours={tours} />} />
        <Route path="*" element={<Landing tours={tours} />} />
      </Routes>
    </BrowserRouter>
  );
}
