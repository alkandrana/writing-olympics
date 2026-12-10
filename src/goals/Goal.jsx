import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Goal() {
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

  return (
    <>
      <h1>{goal.title}</h1>
      <ul class="row list-unstyled bg-info">
        <li class="col">Start Date: {goal.startDate.toLocaleDateString()}</li>
        <li class="col">
          End Date:{" "}
          {goal.deadline.getUTCMonth() +
            1 +
            "-" +
            goal.deadline.getUTCDate() +
            "-" +
            goal.deadline.getUTCFullYear()}
        </li>
        <li class="col">Target: {goal.target.toLocaleString()}</li>
        <li class="col">
          Written:{" "}
          {goal.sessions.reduce((total, ses) => {
            total += ses.words;
          }, 0)}
        </li>
        <li class="col">
          <a href={`/goals/delete/${goal.id}`} class="link-danger">
            Delete
          </a>
        </li>
        <li class="col">
          <a href={`/goals/edit/${goal.id} `} class="link-primary">
            Edit
          </a>
        </li>
      </ul>
      <a href="/sessions/add" class="btn btn-success m-1 text-end">
        Add a Session
      </a>
      <table class="table table-dark table-bordered table-striped">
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
              <td>{ses.start.toLocaleTimeString("en-us", { hour12: false })}</td>
              <td>{ses.stop.toLocaleTimeString("en-us", { hour12: false })}</td>
              <td>{ses.words.toLocaleString()}</td>
              <td>{ses.sceneId}</td>
              <td>
                <a href={`/sessions/edit/${ses.id}`}>Edit</a> |
                <a href={`/sessions/delete/${ses.id}`} class="link-danger">
                  Delete
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
