import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Goal() {
  const { goalId } = useParams();
  const [goal, setGoal] = useState(null);

  const mllsInMinute = 60000;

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

  function formatTime(timeStr) {
    if (timeStr) {
      const date = new Date(timeStr);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return null;

  }

  function getDuration(session) {
    if (!session.startTime || !session.stopTime) {
      return 0;
    }
    const stop = new Date(session.stopTime);
    const start = new Date(session.startTime);
    const milliseconds = stop - start;
    return milliseconds > 0 ? milliseconds / mllsInMinute : 0;
  }

  function getWordsWritten(sessions) {
    return sessions.reduce((total, ses) => {
      return total += ses.words;
    }, 0);
  }

  return (
    goal && (
      <>
        <h1 className="bg-dark p-2">Goal {goal.code} Details</h1>
        <div className="card mx-auto w-25 p-3 bg-dark text-light">
          <h5 className="card-title">{goal.name}</h5>
          <ul className="card-body list-unstyled">
            <li className="p-1">Start Date: {goal.startDate}</li>
            <li className="p-1">End Date: {goal.deadline}</li>
            <li className="p-1">Target: {goal.target.toLocaleString()}</li>
            <li className="p-1">
              Written:{" "}
              {getWordsWritten(goal.sessions).toLocaleString()}
            </li>
            <li className="p-1">
              Status: {new Date(Date.now()) < new Date(goal.deadline) && new Date(Date.now()) > new Date(goal.startDate) ? "In Progress" : "Completed"}
            </li>
            <li className="p-1">
              Progress: {Math.round(getWordsWritten(goal.sessions) / goal.target * 100)}%
              <div className="progress">
                <div className="progress-bar" role="progressbar" style={{ width: Math.round(getWordsWritten(goal.sessions) / goal.target * 100) + "%" }} aria-valuenow={Math.round(getWordsWritten(goal.sessions) / goal.target * 100)} aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </li>
            <li className="p-1"> Actions: {" "}
              <a href={`/goals/delete/${goal.id}`} className="link-danger">
                Delete
              </a>
              {" "}
              <a href={`/goals/edit/${goal.id} `} className="link-primary">
                Edit
              </a>
            </li>
          </ul>
        </div>

        <h3 className="bg-dark p-2">Sessions</h3>

        <a href={`/sessions/add/${goal.id}`} className="btn btn-success m-1 text-end">
          Add a Session
        </a>
        <table className="table table-dark table-bordered table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Start Time</th>
              <th>Stop Time</th>
              <th>Words Written</th>
              <th>Duration</th>
              <th>WPM</th>
              <th>Scene</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {goal.sessions.map((ses) => (
              <tr key={ses.id}>
                <td>{ses.code}</td>
                <td>{ses.date}</td>
                <td>
                  {formatTime(ses.startTime)}
                </td>
                <td>
                  {formatTime(ses.stopTime)}
                </td>
                <td>{ses.words.toLocaleString()}</td>
                <td>{Math.round(getDuration(ses))}</td>
                <td>{getDuration(ses) > 0 ? Math.round(ses.words / getDuration(ses)) : 0}</td>
                <td>{ses.scene.code}</td>
                <td>{ses.type}</td>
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
