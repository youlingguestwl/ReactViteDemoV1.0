import { useState } from "react";
import { Link, useNavigate } from "react-router";

import request from "../api/request.js";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await request.post("/users/login", form);

      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/");
      window.location.reload();
    } catch (err) {
      const detail = err.response?.data?.detail || "登录失败";
      setError(detail);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card glass" onSubmit={handleSubmit}>
        <h2>登录账号</h2>
        <p className="auth-desc">登录成功后会自动跳转到首页。</p >

        {error && <div className="error-box">{error}</div>}

        <label>
          用户名
          <input
            name="username"
            type="text"
            placeholder="请输入用户名"
            value={form.username}
            onChange={handleChange}
          />
        </label>

        <label>
          密码
          <input
            name="password"
            type="password"
            placeholder="请输入密码"
            value={form.password}
            onChange={handleChange}
          />
        </label>

        <button className="submit-button" type="submit" disabled={loading}>
          {loading ? "登录中..." : "登录"}
        </button>

        <p className="switch-text">
          还没有账号？ <Link to="/register">去注册</Link>
        </p >
      </form>
    </section>
  );
}

export default Login;