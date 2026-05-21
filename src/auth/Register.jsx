import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router";

export default function Register() {
  const { register } = useAuth();
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const tryRegister = async (formData) => {
    const firstname = formData.get("FirstName");
    const lastname = formData.get("LastName");
    const email = formData.get("Email");
    const password = formData.get("Password");

    try {
      await register({ firstname, lastname, email, password });
      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <>
      <h1>Register for an account</h1>
      <form action={tryRegister}>
        <label>
          First Name
          <input type="text" name="FirstName" required />
        </label>
        <label>
          Last Name
          <input type="text" name="LastName" required />
        </label>
        <label>
          Email
          <input type="text" name="Email" required />
        </label>
        <label>
          Password
          <input type="text" name="Password" required />
        </label>
        <button>Register</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <Link to="/login">Already have an account? Log in here.</Link>
    </>
  );
}
