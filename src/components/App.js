import React, { useState } from "react";
import './../styles/App.css';

const fields = [
  { id: "name", label: "Name", type: "text", isValid: (v) => v.trim() !== "", message: "Name is required" },
  { id: "email", label: "Email", type: "email", isValid: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: "Please enter a valid email address" },
  { id: "password", label: "Password", type: "password", isValid: (v) => v.length >= 6, message: "Password must be at least 6 characters long" },
];

const App = () => {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setValues({ ...values, [id]: value });
    setTouched({ ...touched, [id]: true });
  };

  return (
    <div>
      <form noValidate onSubmit={(e) => e.preventDefault()}>
        {fields.map(({ id, label, type, isValid, message }) => (
          <div key={id}>
            <label htmlFor={id}>{label}:</label>
            <input id={id} type={type} value={values[id]} onChange={handleChange} onBlur={() => setTouched({ ...touched, [id]: true })} />
            {touched[id] && !isValid(values[id]) && <p className="error-message">{message}</p>}
          </div>
        ))}
      </form>
    </div>
  )
}

export default App
