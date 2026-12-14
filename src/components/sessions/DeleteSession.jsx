import { useState, useEffect } from "react";
import { useParams, useNavigate } from 'react-router-dom';

export default function DeleteSession() {
  const [session, setSession] = useState(null);
  const { sessionId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSession = async () => {
      const res = await fetch(`http://localhost:5088/sessions/${sessionId}`, {
        credentials: "include",
      });
      try {
        const content = await res.json();
        if (res.ok) {
          setSession(content);
          console.log(content);
        }
      } catch (e) {
        console.log(`Error: ${e} - unable to read response content or response doesn't exist.`);
        console.log(`Request status: ${res.status}`);
      }
    };
    fetchSession();
  }, [])

  const handleDeleteSession = async () => {
    const res = await fetch(`http://localhost:5088/sessions/${sessionId}`, {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify([{
        path: "/goalId",
        op: "replace",
        value: null
      }])
    });
    if (res.ok) {
      console.log(`${res.status}: Session removed successfully.`);
      navigate(`/goals/${session.goalId}`);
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

  return session && (
    <>
      < title>Remove Session {session.code}</title >
      <h1>Confirm Remove Session {session.code}</h1>
      <h2 className="text-danger">Are you sure you want to remove this session from the goal?</h2>
      <ul className="list-group w-50">
        <li className="list-group-item bg-dark text-white">Scene: {session.scene.code}</li>
        <li className="list-group-item bg-dark text-white">Start Time: {session.startTime ? new Date(session.startTime).toLocaleString() : ""}</li>
        <li className="list-group-item bg-dark text-white">End Time: {session.stopTime ? new Date(session.stopTime).toLocaleString() : ""}</li>
        <li className="list-group-item bg-dark text-white">Words: {session.words.toLocaleString()}</li>
      </ul>
      <div className="row">
        <button type="button" onClick={handleDeleteSession} className="btn btn-danger col-2 m-3">Remove</button>
        <a href="/goals/" className="col-2 btn btn-warning m-3">Cancel</a>
      </div>
    </>
  )
}
