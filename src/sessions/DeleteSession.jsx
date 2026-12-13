import { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';

export default function DeleteSession() {
  const [session, setSession] = useState(null);
  const { sessionId } = useParams();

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

  const handleDeleteSession = async (e) => {
    const res = await fetch(`http://localhost:5088/sessions/${sessionId}`, {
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

  return session && (
    <>
      < title>Delete Session {session.code}</title >
      <h1>Confirm Delete Session {session.code}</h1>
      <h2 class="text-danger">Are you sure you want to delete this session?</h2>
      <ul class="list-group w-50">
        <li class="list-group-item">Scene: {session.scene.code}</li>
        <li class="list-group-item">Start Time: {session.startTime ? new Date(session.startTime).toLocaleString() : ""}</li>
        <li class="list-group-item">End Time: {session.stopTime ? new Date(session.stopTime).toLocaleString() : ""}</li>
        <li class="list-group-item">Words: {session.words.toLocaleString()}</li>
      </ul>
      <div class="row">
        <form onSubmit={handleDeleteSession} class="col-2">
          <button type="submit" class="btn btn-danger">Delete</button>
        </form>
        <a href="/goals/" class="col-2 btn btn-warning">Cancel</a>
      </div>
    </>
  )
}
