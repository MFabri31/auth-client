import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import Dashboard from "../components/Dashboard";
import Nav from "../components/Nav";
import HomePage from "../pages/HomePage";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { Link } from "react-router-dom";
import Products from "../pages/Products";

export const Router = () => {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginForm />} />
        <Route path="register" element={<RegisterForm />} />
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
        </Route>
        <Route
          path="*"
          element={
            <>
              <h1>404 Not Found!</h1>
              <Link to="/">Go back</Link>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
