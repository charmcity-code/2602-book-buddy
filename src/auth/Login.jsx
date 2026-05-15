import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router";

export default function Login() {
  const { login } = useAuth;
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const tryLogin = async (formData) => {
    const email = formData.get("Email");
    const password = formData.get("Password");
    try {
      await login({ email, password });
      navigate("/books");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <>
      <h1>Log in to your account</h1>
      <form action={tryLogin}>
        <label>
          Email
          <input type="text" name="Email" required />
        </label>
        <label>
          Password
          <input type="text" name="Password" required />
        </label>
        <button>Login</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <Link to="/register">Need an account? Register here.</Link>
    </>
  );
}
