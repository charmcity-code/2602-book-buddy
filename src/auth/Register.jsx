import { useState } from "react";
import { useAuth } from "./AuthContext";
import { Link, useNavigate } from "react-router";
import "../design/Register.css";

/** A form that allows users to register for a new account
 * useNavigate is not built into react - it comes from the react-router library. It is a hook that gives you the tool. When we say const navigate = useNavigate () we are saying use the navigation tool and put in a variable called navigate - then later when we say navigate("/boooks") we are using that same tool to go to that URL. I messed up at first by copying in the data from fitness tracker and I had to go back and fix the return stuff to include all the fields from the API. I am suprised first and last name arent required in the post to make a new account.
*/
export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const tryRegister = async (formData) => {
    setError(null);


    const firstname = formData.get("firstname");
    const lastname = formData.get("lastname");
    const email = formData.get("email");
    const password = formData.get("password");
    try {
      await register({ email, password, firstname, lastname });
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="register-container">
      <h1>Register for an account</h1>
      <form action={tryRegister}>
        <label>
          First Name
          <input type="text" name="firstname"/>
        </label>
        <label>
          Last Name
          <input type="text" name="lastname"/>
        </label>
        <label>
          Email Address
          <input type="text" name="email"/>
        </label>
        <label>
          Password
          <input type="password" name="password" required />
        </label>
        <button>Register</button>
        {error && <p role="alert">{error}</p>}
      </form>
     <p>
        Already have an account? <Link to="/login">Login here.</Link></p>
    </div>
  );
}
