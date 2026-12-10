import { Outlet } from "react-router-dom";
export default function App() {
  return (
    <>
      <h1>Writing Olympics</h1>
      <div>
        <Outlet />
      </div>
    </>
  );
}
