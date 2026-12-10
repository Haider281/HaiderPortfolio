
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

function App() {
  const [token, setToken] = useState(
    sessionStorage.getItem("adminToken")
  );

  const handleLogin = (newToken) => {
    sessionStorage.setItem("adminToken", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    setToken(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/admin"
          element={
            token
              ? <Navigate to="/admin/dashboard" replace />
              : <AdminLogin onLogin={handleLogin} />
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            token
              ? <AdminDashboard
                  token={token}
                  onLogout={handleLogout}
                />
              : <Navigate to="/admin" replace />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
