import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const id = "login-3d-style";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.innerHTML = `
      .login-3d-root {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 10% 10%, rgba(255,255,255,0.05), transparent 6%), linear-gradient(135deg, #0b3d2e, #1c7f50);
        overflow: hidden;
        perspective: 1400px;
      }

      .float-light-login {
        position: absolute;
        width: 360px;
        height: 360px;
        filter: blur(80px);
        opacity: 0.08;
        pointer-events: none;
      }
      .float-login-a { background: radial-gradient(circle, #3dffb8 0%, transparent 40%); left: -100px; top: -60px; }
      .float-login-b { background: radial-gradient(circle, #38ef7d 0%, transparent 35%); right: -120px; bottom: -80px; }

      .login-3d-box {
        width: 420px;
        max-width: 94%;
        transform-style: preserve-3d;
        transition: transform .6s cubic-bezier(.22,.9,.3,1), box-shadow .4s ease;
      }

      .login-card-3d {
        background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02));
        padding: 28px;
        border-radius: 18px;
        box-shadow: 0 30px 60px rgba(0,0,0,0.55), 0 6px 18px rgba(0,0,0,0.4);
        transform: translateZ(40px) rotateY(-4deg);
        backdrop-filter: blur(8px) saturate(130%);
        border: 1px solid rgba(255,255,255,0.04);
      }

      .login-header-area {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 18px;
      }

      .login-logo-box {
        width: 58px;
        height: 58px;
        display: grid;
        place-items: center;
        border-radius: 12px;
        background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
        box-shadow: 0 6px 18px rgba(0,0,0,0.55), inset 0 -6px 20px rgba(255,255,255,0.03);
        transform: translateZ(60px);
        font-weight: 700;
        font-size: 22px;
      }

      .login-title {
        color: #d5ffe9;
        font-size: 20px;
        font-weight: 800;
        transform: translateZ(50px);
        text-shadow: 0 2px 12px rgba(56,239,125,0.2);
      }

      .login-sub {
        color: rgba(200,255,220,0.7);
        font-size: 12px;
        margin-top: 4px;
        transform: translateZ(45px);
      }

      .login-input-group {
        margin-bottom: 14px;
        transform: translateZ(30px);
      }

      .login-input-3d {
        border-radius: 12px;
        padding: 12px 14px;
        background: rgba(255,255,255,0.03);
        border: 1px solid rgba(255,255,255,0.06);
        color: #d5ffe9;
        transition: .18s;
      }

      .login-input-3d:focus {
        outline: none;
        box-shadow: 0 8px 26px rgba(56,239,125,0.15);
        border-color: rgba(56,239,125,0.9);
        transform: translateY(-2px);
      }

      .login-btn-3d {
        width: 100%;
        padding: 12px;
        border-radius: 12px;
        border: none;
        cursor: pointer;
        font-weight: 700;
        transform: translateZ(35px);
        background: linear-gradient(90deg, #11998e, #38ef7d);
        color: white;
        box-shadow: 0 10px 30px rgba(0,0,0,0.35), 0 4px 10px rgba(0,0,0,0.45);
        transition: .18s;
      }

      .login-btn-3d:active {
        transform: translateZ(28px) translateY(1px);
      }

      .login-helper {
        transform: translateZ(25px);
      }

      @media (max-width: 540px) {
        .login-card-3d { padding: 22px; }
        .login-logo-box { width: 48px; height: 48px; }
      }
    `;
    document.head.appendChild(style);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      await Swal.fire({ icon: "success", title: "Login Successful!", text: "Welcome back!", confirmButtonColor: "#1dbf73" });
      navigate("/notes");
    } catch {
      Swal.fire({ icon: "error", title: "Login Failed", text: "Invalid email or password" });
    }
  };

  const tiltMove = (e) => {
    const el = document.querySelector(".login-3d-box");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rx = (-y / rect.height) * 10;
    const ry = (x / rect.width) * 10;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const tiltLeave = () => {
    const el = document.querySelector(".login-3d-box");
    if (el) el.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className="login-3d-root" onMouseMove={tiltMove} onMouseLeave={tiltLeave}>
      <div className="float-light-login float-login-a" />
      <div className="float-light-login float-login-b" />

      <div className="login-3d-box">
        <div className="login-card-3d">
          <div className="login-header-area">
            <div className="login-logo-box">🔑</div>
            <div>
              <div className="login-title">Login to Notes</div>
              <div className="login-sub">Secure login • Fast access to your data</div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-input-group">
              <label className="form-label text-light">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-control login-input-3d"
                placeholder="you@example.com"
              />
            </div>

            <div className="login-input-group">
              <label className="form-label text-light">Password</label>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="form-control login-input-3d"
                placeholder="Enter password"
              />
            </div>

            <div className="d-grid mt-3 login-helper">
              <button className="login-btn-3d" type="submit">Login</button>
            </div>
          </form>

          <div className="text-center mt-3 login-helper">
            <small className="text-light">Don't have an account? <Link to="/signup" className="text-decoration-none" style={{color:'#38ef7d'}}>Signup</Link></small>
          </div>
        </div>
      </div>
    </div>
  );
}