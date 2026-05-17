import { useState } from "react";
import { useAuth } from "./AuthContext";
import { Link, useNavigate, useLocation } from "react-router";
import "../design/Login.css";

/* A form that allows users to log into an existing account. adding the location functionality to grab where the user was at and redirect them BACK to where they were after login.
*/

export default function Login() {
  const location = useLocation();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

// try log in and sync form data
  const tryLogin = async (formData) => {
    setError(null);
//form variables
    const email = formData.get("email");
    const password = formData.get("password");
    try {
      await login({ email, password });
      navigate(location.state?.from?.pathname || "/");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="login-container">
      <h1>Log in to your account</h1>
      <form action={tryLogin}>
        <label>
          Email Address
          <input type="text" name="email" required />
        </label>
        <label>
          Password
          <input type="password" name="password" required />
        </label>
        <button>Login</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <Link to="/register">Need an account? Register here.</Link>
    </div>
  );
}