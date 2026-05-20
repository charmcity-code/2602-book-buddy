import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

function Register({ onLogin }) {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleRegister() {
    try {
      const response = await fetch(API + "/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: firstname,
          lastname: lastname,
          email: email,
          password: password,
        }),
      });
      const data = await response.json();

      if (data.token) {
        onLogin(data.token);
        navigate("/account");
      } else {
        setError(data.message);
      }
    } catch (e) {
      console.error("Register error:", e);
      setError("Something went wrong.");
    }
  }

  return (
    <div
      style={{
        maxWidth: "440px",
        margin: "3rem auto",
        background: "white",
        padding: "2.5rem",
        borderRadius: "12px",
        border: "1px solid #ddd",
      }}
    >
      <h2 style={{ marginBottom: "0.4rem" }}>Create Account</h2>
      <p
        style={{ color: "#777", fontSize: "0.875rem", marginBottom: "1.5rem" }}
      >
        Join Book Buddy today
      </p>

      {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.3rem",
          marginBottom: "1rem",
        }}
      >
        <label style={{ fontSize: "0.8rem", fontWeight: "600" }}>
          First Name
        </label>
        <input
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
          style={{
            padding: "0.6rem 0.8rem",
            border: "1.5px solid #ddd",
            borderRadius: "6px",
            fontSize: "0.9rem",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.3rem",
          marginBottom: "1rem",
        }}
      >
        <label style={{ fontSize: "0.8rem", fontWeight: "600" }}>
          Last Name
        </label>
        <input
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
          style={{
            padding: "0.6rem 0.8rem",
            border: "1.5px solid #ddd",
            borderRadius: "6px",
            fontSize: "0.9rem",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.3rem",
          marginBottom: "1rem",
        }}
      >
        <label style={{ fontSize: "0.8rem", fontWeight: "600" }}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "0.6rem 0.8rem",
            border: "1.5px solid #ddd",
            borderRadius: "6px",
            fontSize: "0.9rem",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.3rem",
          marginBottom: "1.5rem",
        }}
      >
        <label style={{ fontSize: "0.8rem", fontWeight: "600" }}>
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "0.6rem 0.8rem",
            border: "1.5px solid #ddd",
            borderRadius: "6px",
            fontSize: "0.9rem",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          onClick={() => navigate("/login")}
          style={{
            color: "blue",
            cursor: "pointer",
            fontSize: "0.875rem",
            textDecoration: "underline",
          }}
        >
          Already have an account?
        </span>
        <button
          onClick={handleRegister}
          style={{
            background: "#c8882a",
            color: "white",
            border: "none",
            padding: "0.6rem 1.4rem",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;
