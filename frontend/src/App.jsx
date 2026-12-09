
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import UserRegister from "./pages/UserRegister";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function Home() {
  return (
    <div className="home-page">

      <header className="home-header">
        <h1>Subscription Control Management System</h1>
        <p>
          Manage your subscriptions easily in one place.
        </p>
      </header>

      <main className="home-options">

        <div className="option-card">
          <h2>User</h2>

          <p>
            Create an account, explore subscription plans
            and manage your subscriptions.
          </p>

          <Link to="/user/register">
            <button>Register</button>
          </Link>

          <Link to="/user/login">
            <button className="secondary-button">
              User Login
            </button>
          </Link>
        </div>

        <div className="option-card">
          <h2>Admin</h2>

          <p>
            Manage subscription plans and monitor
            user subscriptions.
          </p>

          <Link to="/admin/login">
            <button>Admin Login</button>
          </Link>
        </div>

      </main>

      <footer className="home-footer">
        <p>Subscription Control Management System</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/user/register"
          element={<UserRegister />}
        />

        <Route
          path="/user/login"
          element={<UserLogin />}
        />

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/user/dashboard"
          element={<UserDashboard />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route path="*" element={<Home />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
