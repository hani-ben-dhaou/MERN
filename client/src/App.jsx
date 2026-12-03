import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useSelector } from "react-redux";
import { Route, Routes } from "react-router-dom";
import Navbarr from "./components/Navbarr";
import ProtectedRoute from "./components/ProtectedRoute";
import Categories from "./pages/Categories";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Products from "./pages/Products";
import Register from "./pages/Register";
import Suppliers from "./pages/Suppliers";

function App() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="app-shell">
      <Navbarr />

      <main className="app-main">
        <div className="container py-4">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Products />
                </ProtectedRoute>
              }
            />
            <Route
              path="/categories"
              element={
                <ProtectedRoute>
                  <Categories />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fournisseurs"
              element={
                <ProtectedRoute>
                  <Suppliers />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>

      <footer className="app-footer">
        GestiMag — Mini projet MERN · {user ? `Connecté en tant que ${user.name}` : "Gestion de magasin"}
      </footer>
    </div>
  );
}

export default App;
