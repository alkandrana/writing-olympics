import { useState } from "react";
export default function Register() {
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const formData = new FormData(target);
    const auth = Object.fromEntries(formData.entries());
    if (auth.password != auth.confirmPassword) {
      setError("Passwords do not match");
      return;
    } else {
      delete auth.confirmPassword;
    }

    const res = fetch("http://localhost:5088/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: auth
    });
    if (res.ok) {
      console.log("Successfully registered");
      navigate("/account/login");
    } else {
      let message = `An error occurred while registering: ${res.status}`;
      try {
        const content = await res.json();
        message += content;
      } catch (e) {
        console.log("Unable to read response message or no message sent: ", e);
      }
      setError(message);
    }
  }

  return (
    <>
      {error && <div className="text-red-600">{error}</div>}
      <h1>Register</h1>
      <form onSubmit={handleRegister}>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" />
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input type="password" name="confirmPassword" />
        <button type="submit">Register</button>
      </form>
    </>
  )
}
