import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  // state variables for the input boxes
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // state for handling error or success messages
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const navigate = useNavigate();

  // login form submission
  async function handleLoginSubmit(event) {
    event.preventDefault();
    // stop page reload
    setError(null);

    try {
      const response = await fetch(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Invalid login credentials");
      }

      // API returns a secure token string
      setSuccessMessage("Login successful! Redirecting to your account...");

      // save token so app remembers
      localStorage.setItem("token", result.token);

      // clear inputs
      setEmail("");
      setPassword("");

      // send to account page after 2 seconds
      setTimeout(() => {
        navigate("/account");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  }

  // render login form UI
  return (
    <div className="auth-container">
      <h2>Log In to Book Buddy</h2>

      {error && (
        <p className="error-message" style={{ color: "red" }}>
          {error}
        </p>
      )}
      {successMessage && (
        <p className="success-message" style={{ color: "green" }}>
          {successMessage}
        </p>
      )}

      <form onSubmit={handleLoginSubmit} className="auth-form">
        <label>
          Email Address:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit">Log In</button>
      </form>

      <p>
        <p>
          {"Don't have an account yet?"}{" "}
          <Link to="/register">Register here</Link>
        </p>
      </p>
    </div>
  );
}
