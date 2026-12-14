import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./app.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import AddGoal from "./components/goals/AddGoal.jsx";
import DeleteGoal from "./components/goals/DeleteGoal.jsx";
import Goal from "./components/goals/Goal.jsx";
import Goals from "./components/goals/Goals.jsx";
import EditGoal from "./components/goals/EditGoal.jsx";
import Sessions from "./components/sessions/Sessions.jsx";
import Session from "./components/sessions/Session.jsx";
import AddSession from "./components/sessions/AddSession.jsx";
import DeleteSession from "./components/sessions/DeleteSession.jsx";
import EditSession from "./components/sessions/EditSession.jsx";
import Register from "./components/account/Register.jsx";
import Login from "./components/account/Login.jsx";
import Profile from "./components/account/Profile.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route path="account">
          <Route path="profile" element={<Profile />} />
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
        </Route>
        <Route path="goals">
          <Route index element={<Goals />} />
          <Route path=":goalId" element={<Goal />} />
          <Route path="add" element={<AddGoal />} />
          <Route path="edit/:goalId" element={<EditGoal />} />
          <Route path="delete/:goalId" element={<DeleteGoal />} />
        </Route>
        <Route path="sessions">
          <Route path=":sessionId" element={<Session />} />
          <Route path="add/:goalId" element={<Sessions />} />
          <Route path="edit/:sessionId" element={<EditSession />} />
          <Route path="delete/:sessionId" element={<DeleteSession />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>,
);
