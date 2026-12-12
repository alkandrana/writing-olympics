import { useNavigate } from "react-router-dom";
export default function Login() {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const formData = new FormData(target);
    const auth = Object.fromEntries(formData.entries());
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(auth)
    }
    const res = await fetch("http://localhost:5088/login?useCookies=true", options);
    console.log("Login response: ", res);
    if (res.ok) {
      console.log("Login successful");
      navigate("/goals/");
    } else {
      console.log("There was a problem logging in: ", res.status);
      try {
        const content = await res.json();
        console.log(content);
      } catch (e) {
        console.log("Response could not be parsed, or response does not exist: ", e);
      }
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <div>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" />
      </div>
      <button type="submit">Log In</button>
    </form>
  )
}
