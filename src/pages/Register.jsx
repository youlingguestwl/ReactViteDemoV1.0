import { useState } from "react";
import { Link, useNavigate } from "react-router";

import request from "../api/request.js";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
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
      await request.post("/users/register", form);

      alert("注册成功，请登录");
      navigate("/login");
    } catch (err) {
      const detail = err.response?.data?.detail || "注册失败";
      setError(detail);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card glass" onSubmit={handleSubmit}>
        <h2>注册账号</h2>
        <p className="auth-desc">创建一个新账号，然后跳转到登录页面。</p >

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
          邮箱
          <input
            name="email"
            type="email"
            placeholder="请输入邮箱"
            value={form.email}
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
          {loading ? "注册中..." : "注册"}
        </button>

        <p className="switch-text">
          已经有账号？ <Link to="/login">去登录</Link>
        </p >
      </form>
    </section>
  );
}

export default Register;