import { Link, Route, Routes, useNavigate } from "react-router";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

function App() {
  const navigate = useNavigate();

  const userText = localStorage.getItem("user");
  const user = userText ? JSON.parse(userText) : null;

  function handleLogout() {
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  }

  return (
    <div className="app">
      <header className="navbar glass">
        <Link to="/" className="logo">
          FastAPI Auth
        </Link>

        <nav className="nav-links">
          {user ? (
            <>
              <span className="welcome">欢迎你，{user.username}</span>
              <button className="nav-button" onClick={handleLogout}>
                退出登录
              </button>
            </>
          ) : (
            <>
              <Link to="/register">注册</Link>
              <Link to="/login">登录</Link>
            </>
          )}
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;