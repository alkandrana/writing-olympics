import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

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

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  return (
    goal && (
      <>
        <h1>{goal.name}</h1>
        <ul className="row list-unstyled bg-info">
          <li className="col">Start Date: {formatDate(goal.startDate)}</li>
          <li className="col">End Date: {formatDate(goal.deadline)}</li>
          <li className="col">Target: {goal.target.toLocaleString()}</li>
          <li className="col">
            Written:{" "}
            {goal.sessions.reduce((total, ses) => {
              total += ses.words;
            }, 0)}
          </li>
          <li className="col">
            <a href={`/goals/delete/${goal.id}`} className="link-danger">
              Delete
            </a>
          </li>
          <li className="col">
            <a href={`/goals/edit/${goal.id} `} className="link-primary">
              Edit
            </a>
          </li>
        </ul>
        <a href="/sessions/add" className="btn btn-success m-1 text-end">
          Add a Session
        </a>
        <table className="table table-dark table-bordered table-striped">
          <thead>
            <tr>
              <th>Date</th>
              <th>Start Time</th>
              <th>Stop Time</th>
              <th>Words Written</th>
              <th>Scene ID</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {goal.sessions.map((ses) => (
              <tr>
                <td>{ses.start.toLocaleDateString()}</td>
                <td>
                  {ses.start.toLocaleTimeString("en-us", { hour12: false })}
                </td>
                <td>
                  {ses.stop.toLocaleTimeString("en-us", { hour12: false })}
                </td>
                <td>{ses.words.toLocaleString()}</td>
                <td>{ses.sceneId}</td>
                <td>
                  <a href={`/sessions/edit/${ses.id}`}>Edit</a> |
                  <a
                    href={`/sessions/delete/${ses.id}`}
                    className="link-danger"
                  >
                    Delete
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    )
  );
}
