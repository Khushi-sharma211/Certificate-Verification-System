import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      form
    );

    localStorage.setItem("token", res.data.token);

    const email = form.email;   // login form email use karenge

    const certRes = await fetch(
      `http://localhost:5000/api/certificate/user-certificate/${email}`
    );

    let certData = null;

    if (certRes.ok) {
      certData = await certRes.json();
      alert("Login Successful ✅\nYour Certificate ID: " + certData.certificateId);
    } else {
      alert("Login Successful ✅");
    }

    /* ======================
       Redirect Logic
    ====================== */

    if (res.data.role === "admin") {

      navigate("/admin-dashboard");

    } else {

      if (certData) {
        navigate(`/verify?id=${certData.certificateId}`);
      } else {
        navigate("/verify");
      }

    }

  } catch (err) {
    alert(err.response?.data?.message || "Login Failed");
  }
};

  return (

    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)"
      }}
    >

      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          width: "320px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.25)"
        }}
      >

        <h2 style={{ marginBottom: "20px" }}>Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "6px",
              border: "1px solid #ccc"
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
              borderRadius: "6px",
              border: "1px solid #cccccc"
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              background: "#2575fc",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Login
          </button>

        </form>

        <p style={{ marginTop: "15px" }}>
          Don't have account? <Link to="/signup">Signup</Link>
        </p>

      </div>

    </div>

  );
}

export default Login;