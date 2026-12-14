import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import SessionList from "../sessions/SessionList.jsx";
import Card from "../ui/Card.jsx";

export default function Goal() {
  const { goalId } = useParams();
  const [goal, setGoal] = useState(null);

  console.log(goalId);
  useEffect(() => {
    const fetchGoal = async () => {
      const res = await fetch(`http://localhost:5088/goals/${goalId}`, {
        credentials: "include",
      });
      try {
        const content = await res.json();
        if (res.ok) {
          setGoal(content);
          console.log("Successfully fetched goal: ", content);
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

  function getWordsWritten(sessions) {
    return sessions.reduce((total, ses) => {
      return (total += ses.words);
    }, 0);
  }

  function displayGoal(goal){
    return {
      id: goal.id,
      code: goal.code,
      name: goal.name,
      start: goal.startDate,
      end: goal.deadline,
      target: goal.target.toLocaleString(),
      written: getWordsWritten(goal.sessions).toLocaleString(),
      status: new Date(Date.now()) < new Date(goal.deadline) &&
      new Date(Date.now()) > new Date(goal.startDate)
          ? "In Progress"
          : "Completed",
      progress: Math.round((getWordsWritten(goal.sessions) / goal.target) * 100)
    }
  }

  return (
    goal && (
      <>
        <div className="row bg-dark rounded p-3 w-100 mx-auto mt-5">
          <h1 className="bg-dark p-2 col">Goal {goal.code} Details</h1>
          <Link to="/goals" className="p-3 col-2">Back to Goals</Link>
        </div>
        
        <Card title={goal.name} recordType={"goal"} record={displayGoal(goal)} />
        <div className="row bg-dark rounded p-3 w-100 mx-auto mt-5">
          <h3 className="p-2 col">Sessions</h3>

          <Link
            to={`/sessions/add/${goal.id}`}
            className="btn btn-success w-10 m-1 text-end col-2 text-center"
          >
            Add Sessions
          </Link>
        </div>
        <SessionList sessions={goal.sessions} />
      </>
    )
  );
}
