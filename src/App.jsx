import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const url = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  useEffect(() => {
    const checkIsLoggedIn = async () => {
      const res = await fetch(`${url}/manage/info`, { credentials: "include" });
      console.log("Login status: ", res);
      return res.status != 401;
    };

    checkIsLoggedIn().then((result) => setIsLoggedIn(result));
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    const endpoint = `${url}/logout`;
    console.log(endpoint);
    const res = await fetch(endpoint, {
      method: "POST",
      credentials: "include",
    });
    if (res.ok) {
      console.log("Logged out.");
      navigate("/");
    } else {
      console.log("An error occurred: ", res.status);
      try {
        const content = await res.json();
        console.log("Message: ", content);
      } catch (e) {
        console.log("Response could not be parsed or no response given: ", e);
      }
    }
  };

  return (
    <div className="text-light min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">Writing Olympics</span>
        </div>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a href="/" className="nav-link">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a href="/goals/" className="nav-link">
                Dashboard
              </a>
            </li>
            <li className="nav-item">
              {isLoggedIn ? (
                <form onSubmit={handleLogout}>
                  <button className="btn btn-link" type="submit">
                    Logout
                  </button>
                </form>
              ) : (
                <a href="/account/login" className="nav-link">
                  Login
                </a>
              )}
            </li>
            <li className="nav-item"></li>
          </ul>
        </div>
      </nav>
      <div className="mx-auto w-75">
        <Outlet />
      </div>
    </div>
  );
}
