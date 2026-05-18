import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: ""
  });

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await register(form);
    if (res.user) navigate("/login");
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input
        placeholder="First Name"
        value={form.firstname}
        onChange={(e) => setForm({ ...form, firstname: e.target.value })}
      />
      <input
        placeholder="Last Name"
        value={form.lastname}
        onChange={(e) => setForm({ ...form, lastname: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit">Register</button>
    </form>
  );
}