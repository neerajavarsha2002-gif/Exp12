import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");

  const handleLogin = async () => {
    if (name === "") {
      alert("Please enter name");
      return;
    }

    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    const data = await response.json();

    // Save token
    localStorage.setItem("token", data.token);

    alert("Login Successful");
  };

  return (
    <div>
      <h1>Login Page</h1>

      <input
        type="text"
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleLogin}>Login</button>

      <br />
      <br />

      <Link to="/register">Go to Register</Link>
    </div>
  );
}

export default Login;