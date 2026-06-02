import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  // state variables for each form input box
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // state for error or success messages
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const navigate = useNavigate();

  // handle the form submission
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    setError(null); // reset any old errors

    try {
      const response = await fetch(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstname: firstname,
            lastname: lastname,
            email: email,
            password: password,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        // if API throws error, catch here
        throw new Error(result.message || "Registration failed");
      }

      // show success message and clear out form inputs
      setSuccessMessage(
        "Account created successfully! Redirecting to login...",
      );
      setFirstname("");
      setLastname("");
      setEmail("");
      setPassword("");

      // automatically send to the login page after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  }

  // render registration form UI
  return (
    <div className="auth-container">
      <h2>Create an Account</h2>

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

      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          First Name:
          <input
            type="text"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
          />
        </label>

        <label>
          Last Name:
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            required
          />
        </label>

        <label>
          Email:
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

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}
