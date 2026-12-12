import { Outlet } from "react-router-dom";
export default function App() {
  return (
    <div className="text-light">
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
              <a href="/account/login" className="nav-link">
                Login
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
