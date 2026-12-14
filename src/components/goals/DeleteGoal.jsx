import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function DeleteGoal() {
  const { goalId } = useParams();
  const [goal, setGoal] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGoal = async () => {
      const res = await fetch(`http://localhost:5088/goals/${goalId}`, {
        credentials: "include",
      });
      try {
        const content = await res.json();
        if (res.ok) {
          setGoal(content);
          console.log(content);
        }
      } catch (e) {
        console.log(
          `Error: ${e} - unable to read response content or response doesn't exist.`,
        );
        console.log(`Request status: ${res.status}`);
      }
    };
    fetchGoal();
  }, []);

  const handleDelete = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5088/goals/${goalId}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      console.log(`${res.status}: Goal deleted successfully.`);
      navigate("/goals");
    } else {
      console.log("An error occurred: ", res.status);
      try {
        const message = await res.json();
        console.log("Error message: ", message);
      } catch (e) {
        console.log("Could not read response or no response text found: ", e);
      }
    }
  };

  return (
    goal && (
      <>
        <h1 className="text-danger">Confirm Delete Goal {goal.code}</h1>
        <h2 className="text-danger">
          Are you sure you want to delete {goal.name}?
        </h2>
        <ul>
          <li>Title: {goal.name}</li>
          <li>ID: {goal.code}</li>
          <li>Start Date: {goal.startDate}</li>
          <li>End Date: {goal.deadline}</li>
          <li>Target: {goal.target}</li>
          <li>Sessions: {goal.sessions.length}</li>
        </ul>
        <form onSubmit={handleDelete}>
          <button type="submit">Delete</button>
        </form>
        <Link to={`/goals/${goal.id}`}>Cancel</Link>
      </>
    )
  );
}
