import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import AddForm from "./goals/AddForm.jsx";
import DeleteGoal from "./goals/DeleteGoal.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route path="goals">
          <Route path="add" element={<AddForm />} />
          <Route path="delete" element={<DeleteGoal />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>,
);
