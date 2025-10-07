import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/header";
import BuscadorPage from "./pages/buscadorPage";
import ProfilePage from "./pages/ProfilePage";
import UserPage from "./pages/userPage";
import NotFoundPage from "./pages/NotFoundPage";

function AppWrapper() {
  const location = useLocation();

  useEffect(() => {
    switch (location.pathname) {
      case "/":
        document.body.style.background = "linear-gradient(to bottom, #ff4b5c, #ff6f61, #ff4b5c)";
        break;
      case "/profile":
        document.body.style.background = "linear-gradient(to bottom, #ff4b5c, #ff6f61, #ff4b5c)";
        break;
      case location.pathname.startsWith("/user/"):
        document.body.style.backgroundColor = "#fff5e6"; // Página do usuário
        break;
      default:
        document.body.style.backgroundColor = "#ffe6e6"; // NotFoundPage
    }
  }, [location.pathname]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<BuscadorPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/user/:id" element={<UserPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
