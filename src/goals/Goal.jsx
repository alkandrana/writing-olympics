import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SessionList from "../sessions/SessionList";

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

  return (
    goal && (
      <>
        <h1 className="bg-dark p-2">Goal {goal.code} Details</h1>
        <div className="card mx-auto p-3 bg-dark text-light">
          <h5 className="card-title">{goal.name}</h5>
          <ul className="card-body list-unstyled">
            <li className="p-1">Start Date: {goal.startDate}</li>
            <li className="p-1">End Date: {goal.deadline}</li>
            <li className="p-1">Target: {goal.target.toLocaleString()}</li>
            <li className="p-1">
              Written: {getWordsWritten(goal.sessions).toLocaleString()}
            </li>
            <li className="p-1">
              Status:{" "}
              {new Date(Date.now()) < new Date(goal.deadline) &&
              new Date(Date.now()) > new Date(goal.startDate)
                ? "In Progress"
                : "Completed"}
            </li>
            <li className="p-1">
              Progress:{" "}
              {Math.round((getWordsWritten(goal.sessions) / goal.target) * 100)}
              %
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{
                    width:
                      Math.round(
                        (getWordsWritten(goal.sessions) / goal.target) * 100,
                      ) + "%",
                  }}
                  aria-valuenow={Math.round(
                    (getWordsWritten(goal.sessions) / goal.target) * 100,
                  )}
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
            </li>
            <li className="p-1">
              {" "}
              Actions:{" "}
              <a href={`/goals/delete/${goal.id}`} className="link-danger">
                Delete
              </a>{" "}
              <a href={`/goals/edit/${goal.id} `} className="link-primary">
                Edit
              </a>
            </li>
          </ul>
        </div>
        <div className="row bg-dark rounded p-3 w-100 mx-auto mt-5">
          <h3 className="p-2 col">Sessions</h3>

          <a
            href={`/sessions/add/${goal.id}`}
            className="btn btn-success w-10 m-1 text-end col-2 text-center"
          >
            Add Sessions
          </a>
        </div>
        <SessionList sessions={goal.sessions} />
      </>
    )
  );
}
