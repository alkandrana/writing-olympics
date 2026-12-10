import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function DeleteGoal() {
  const { goalId } = useParams();
  const [goal, setGoal] = useState(null);

  useEffect(() => {
    const fetchGoal = async () => {
      const res = await fetch(`https://localhost:5088/goals/${goalId}`, {
        credentials: "include",
      });
      try {
        const content = await res.json();
        if (res.ok) {
          setGoal(content);
          console.log(content);
        }
      } catch (e) {
        console.log(`Error: ${e} - unable to read response content or response doesn't exist.`);
        console.log(`Request status: ${res.status}`);
      }
    };
    fetchGoal();
  }, []);

  const handleDelete = async () => {
    const res = await fetch(`http://localhost:5088/goals/${goalId}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      console.log(`${res.status}: Goal deleted successfully.`);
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
        <h1>Confirm Delete Goal {goal.title}</h1>
        <h2>Are you sure you want to delete {goal.title}?</h2>
        <ul>
          <li>Title: {goal.title}</li>
          <li>Start Date: {goal.start}</li>
          <li>End Date: {goal.stop}</li>
          <li>Target: {goal.target}</li>
        </ul>
        <form onSubmit={handleDelete}>
          <button type="submit">Delete</button>
        </form>
        <a href="/goals/">Cancel</a>
      </>
    )
  );
}
