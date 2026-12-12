// Activity B — one form, one state object, one handleChange
import { useState } from "react";

const emptyForm = { name: "", email: "", password: "" };

function SignupForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  // ONE handler for all inputs: uses the input's name attribute as the key
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value })); // copy old object, change one field
  }

  function handleSubmit(e) {
    e.preventDefault(); // React does NOT stop the page reload for you

    // Build an errors object
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.includes("@")) next.email = "Enter a valid email";
    if (form.password.length < 8) next.password = "At least 8 characters";
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setMessage("");
      return; // stop: there are errors
    }

    console.log("Submitting", form);
    setMessage(`Welcome, ${form.name}!`);
    setForm(emptyForm); // valid submit -> clear fields
  }

  // Controlled inputs: value comes FROM state, onChange writes TO state.
  // Remove one onChange to see the field freeze (read-only).
  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Sign up</h2>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}

      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={handleChange} />
      </label>
      {errors.password && <p className="error">{errors.password}</p>}

      <button type="submit">Sign up</button>
      {message && <p className="success">{message}</p>}
    </form>
  );
}

export default SignupForm;
