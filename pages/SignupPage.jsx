import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function SignupPage() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  useEffect(() => {
    // Inject component-specific styles so user doesn't need separate CSS file
    const styleId = "signup-3d-styles";
    if (document.getElementById(styleId)) return;

    const style = document.createElement("style");
    style.id = styleId;
    style.innerHTML = `
      .signup-3d-root {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 10% 10%, rgba(255,255,255,0.03), transparent 5%),
                    linear-gradient(135deg, #0f172a 0%, #0b1221 60%);
        overflow: hidden;
        perspective: 1400px;
      }

      .signup-3d-scene {
        width: 420px;
        max-width: 94%;
        transform-style: preserve-3d;
        transition: transform 0.6s cubic-bezier(.22,.9,.3,1), box-shadow 0.4s ease;
      }

      .signup-3d-card {
        background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
        border-radius: 18px;
        padding: 28px;
        box-shadow: 0 30px 60px rgba(2,6,23,0.6), 0 6px 18px rgba(2,6,23,0.45);
        transform: translateZ(40px) rotateY(-4deg);
        backdrop-filter: blur(8px) saturate(120%);
        border: 1px solid rgba(255,255,255,0.04);
      }

      .signup-3d-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 18px;
      }

      .signup-logo {
        width: 58px;
        height: 58px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        font-weight: 700;
        font-size: 22px;
        background: linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
        box-shadow: 0 6px 18px rgba(3,10,35,0.6), inset 0 -6px 20px rgba(255,255,255,0.02);
        transform: translateZ(60px);
      }

      .signup-title {
        color: #e6f0ff;
        font-size: 20px;
        font-weight: 800;
        letter-spacing: -0.4px;
        transform: translateZ(50px);
        text-shadow: 0 2px 14px rgba(79, 116, 255, 0.12);
      }

      .signup-sub {
        color: rgba(230,240,255,0.7);
        font-size: 12px;
        margin-top: 6px;
        transform: translateZ(45px);
      }

      .form-group {
        margin-bottom: 14px;
        transform: translateZ(30px);
      }

      .form-control-3d {
        border-radius: 12px;
        padding: 12px 14px;
        background: rgba(255,255,255,0.03);
        border: 1px solid rgba(255,255,255,0.06);
        color: #e6eefc;
        transition: box-shadow 0.18s ease, transform 0.18s ease, border 0.18s ease;
      }

      .form-control-3d:focus {
        outline: none;
        box-shadow: 0 8px 30px rgba(79,116,255,0.14);
        border-color: rgba(79,116,255,0.9);
        transform: translateY(-2px);
      }

      .btn-3d {
        width: 100%;
        border-radius: 12px;
        padding: 12px 14px;
        font-weight: 700;
        letter-spacing: 0.2px;
        transform: translateZ(35px);
        transition: transform 0.18s ease, box-shadow 0.2s ease;
        border: none;
        cursor: pointer;
        background: linear-gradient(90deg, rgba(79,116,255,0.95), rgba(49,80,255,0.95));
        box-shadow: 0 10px 30px rgba(49,80,255,0.18), 0 4px 10px rgba(2,6,23,0.5);
        color: white;
      }

      .btn-3d:active { transform: translateZ(28px) translateY(1px); }

      .helper-row { transform: translateZ(25px); }

      /* ambient floating lights */
      .float-light {
        position: absolute;
        width: 360px;
        height: 360px;
        filter: blur(80px);
        opacity: 0.08;
        pointer-events: none;
      }

      .float-a { background: radial-gradient(circle, #5b8cff 0%, transparent 40%); left: -80px; top: -60px; }
      .float-b { background: radial-gradient(circle, #6be6d8 0%, transparent 35%); right: -100px; bottom: -80px; }

      @media (max-width: 540px) {
        .signup-3d-scene { transform: none; }
        .signup-3d-card { padding: 20px; }
        .signup-logo { width: 48px; height: 48px; }
      }
    `;

    document.head.appendChild(style);

    return () => {
      // optional cleanup if component unmounts
    };
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", formData, { withCredentials: true });

      Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: "Signup successful! Please log in to continue.",
        confirmButtonColor: "#3085d6",
      });

      navigate("/login");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed!",
        text: err?.response?.data?.msg || "Something went wrong. Please try again.",
        confirmButtonColor: "#d33",
      });
    }
  };

  // small tilt effect on mouse move
  const handleMouseMove = (e) => {
    const el = document.querySelector(".signup-3d-scene");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rx = (-y / rect.height) * 12; // rotateX
    const ry = (x / rect.width) * 12; // rotateY
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    el.style.transition = "transform 0.12s cubic-bezier(.22,.9,.3,1)";
  };

  const handleMouseLeave = () => {
    const el = document.querySelector(".signup-3d-scene");
    if (!el) return;
    el.style.transform = "rotateX(0deg) rotateY(0deg)";
    el.style.transition = "transform 0.6s cubic-bezier(.22,.9,.3,1)";
  };

  return (
    <div className="signup-3d-root" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="float-light float-a" aria-hidden />
      <div className="float-light float-b" aria-hidden />

      <div className="signup-3d-scene">
        <div className="signup-3d-card">
          <div className="signup-3d-header">
            <div className="signup-logo">📝</div>
            <div>
              <div className="signup-title">Create Account</div>
              <div className="signup-sub">Fast, secure sign up — your data stays local until server accepts it.</div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label text-muted">Username</label>
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="form-control form-control-3d"
                placeholder="Enter username"
                autoComplete="username"
              />
            </div>

            <div className="form-group">
              <label className="form-label text-muted">Email</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-control form-control-3d"
                placeholder="you@example.com"
                type="email"
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label text-muted">Password</label>
              <input
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="form-control form-control-3d"
                placeholder="Choose a strong password"
                type="password"
                autoComplete="new-password"
              />
            </div>

            <div className="d-grid mt-3 helper-row">
              <button className="btn btn-3d" type="submit">Sign Up</button>
            </div>
          </form>

          <div className="text-center mt-3 helper-row">
            <small className="text-muted">Already have an account? <Link to="/login" className="text-decoration-none">Login</Link></small>
          </div>
        </div>
      </div>
    </div>
  );
}
