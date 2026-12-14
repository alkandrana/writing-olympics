import { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';

export default function EditSession() {
  const [session, setSession] = useState(null);
  const [goals, setGoals] = useState([]);
  const { sessionId } = useParams();
  const url = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchSession = async () => {
      const res = await fetch(`${url}/sessions/${sessionId}`, {
        credentials: "include",
      });
      try {
        const content = await res.json();
        if (res.ok) {
          setSession(content);
          console.log("Successfully fetched session to edit: ", content);
        }
      } catch (e) {
        console.log(`Error: ${e} - unable to read response content or response doesn't exist.`);
        console.log(`Request status: ${res.status}`);
      }
    };
    const fetchGoals = async () => {
      const res = await fetch(`${url}/goals`, { credentials: "include" });
      if (res.ok) {
        const goals = await res.json();
        setGoals(goals);
        console.log("Successfully fetched goals list: ", goals);
      } else {
        console.log(`An error occurred: ${res.status}`);
      }
    };

    fetchSession();
    fetchGoals();
  }, []);

  const handleEditGoal = async (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const formData = new FormData(target);
    const session = Object.fromEntries(formData.entries());
    console.log(session);
    const body = [];
    for (let key in session) {
      body.append({
        path: `/${key}`,
        op: "replace",
        value: session[key],
      });
    }
    const options = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: body
    };

    const res = await fetch(`${url}/sessions/${sessionId}`, options);
    try {
      const content = await res.json();
      if (res.ok) {
        console.log("Session updated successfully: ", content);
        navigate(`/goals/${session.goalId}`);
      } else {
        console.log("An error occurred: ", res.status, content);
      }
    } catch (e) {
      console.log("Could not read response message or no message returned: ", e);
      console.log("Request status: ", res.status);
    }
  };

  return session && goals.length > 0 && (
    <>
      <title>Edit {session.code}</title>
      <h1>Edit Session {session.code}</h1>
      <form onSubmit={handleEditGoal}>
        <div className="row">
          <div className="col-2">
            <label htmlFor="scene" className="col-form-label">Scene</label>
          </div>
          <input type="text" name="sceneId" id="scene" defaultValue={session.sceneId} className="col form-control" />
        </div>
        <div className="row">
          <div className="col-2">
            <label htmlFor="date" className="col-form-label">Date</label>
          </div>
          <input type="date" name="date" id="date" defaultValue={session.date} className="col form-control" />
        </div>

        <div className="row">
          <div className="col-2">
            <label htmlFor="startTime" className="col-form-label">Start Time</label>
          </div>
          <input type="time" step="1" name="startTime" id="startTime" defaultValue={session.startTime} className="col form-control" />
        </div>
        <div className="row">
          <div className="col-2">
            <label htmlFor="stopTime" className="col-form-label">End Time</label>
          </div>
          <input type="time" step="1" name="stopTime" id="stopTime" defaultValue={session.stopTime} className="col form-control" />
        </div>

        <div className="row">
          <div className="col-2">
            <label htmlFor="words" className="col-form-label">Words Written</label>
          </div>
          <input type="number" name="words" id="words" defaultValue={session.words} className="col form-control" />
        </div>
        <div className="row">
          <div className="col-2">
            <label className="col-form-label" htmlFor="goalId">Goal</label>
          </div>
          <select name="goalId" id="goalId" defaultValue={String(session.goalId)} className="col form-control">
            <option value="">select a goal</option>
            {goals.map((g) => (

              <option key={g.id} value={g.id} >{g.name}</option>
            ))
            }
          </select>
        </div>
        <div>
          <button type="submit" className="btn btn-success">Save Changes</button>
          <a href={`/goals/${session.goalId}`} className="btn btn-warning">Cancel</a>
        </div>
      </form >
    </>
  )
}
