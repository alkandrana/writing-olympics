import { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';

export default function EditSession() {
  const [session, setSession] = useState(null);
  const [goals, setGoals] = useState([]);
  const { sessionId } = useParams();

  useEffect(() => {
    const fetchSession = async () => {
      const res = await fetch(`https://localhost:5088/sessions/${sessionId}`, {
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
    const fetchGoals = async () => {
      const res = await fetch("http://localhost:5088/goals");
      if (res.ok) {
        const goals = await res.json();
        setGoals(goals);
        console.log(goals);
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
        value: goal[key],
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

    const res = await fetch(`http://localhost:5088/sessions/${sessionId}`, options);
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

  return session && (
    <>
      <title>Edit {session.code}</title>
      <h1>Edit Session {session.code}</h1>
      <form onSubmit={handleEditGoal}>
        <div class="row">
          <div class="col-2">
            <label htmlFor="scene" class="col-form-label">Scene</label>
          </div>
          <input type="text" name="sceneId" id="scene" defaultValue={session.sceneId} class="col form-control" />
        </div>
        <div class="row">
          <div class="col-2">
            <label htmlFor="date" class="col-form-label">Date</label>
          </div>
          <input type="date" name="date" id="date" defaultValue={session.date} class="col form-control" />
        </div>

        <div class="row">
          <div class="col-2">
            <label htmlFor="startTime" class="col-form-label">Start Time</label>
          </div>
          <input type="time" step="1" name="startTime" id="startTime" defaultValue={session.startTime} class="col form-control" />
        </div>
        <div class="row">
          <div class="col-2">
            <label htmlFor="stopTime" class="col-form-label">End Time</label>
          </div>
          <input type="time" step="1" name="stopTime" id="stopTime" defaltValue={session.stopTime} class="col form-control" />
        </div>

        <div class="row">
          <div class="col-2">
            <label htmlFor="words" class="col-form-label">Words Written</label>
          </div>
          <input type="number" name="words" id="words" defaultValue={session.words} class="col form-control" />
        </div>
        <div class="row">
          <div class="col-2">
            <label class="col-form-label" htmlFor="goalId">Goal</label>
          </div>
          <select name="goalId" id="goalId" class="col form-control">
            <option value="">select a goal</option>
            {goals.map((g) => (

              <option value={g.id} selected={g.id == session.goalId}>{g.title}</option>
            ))
            }
          </select>
        </div>
        <div>
          <button type="submit" class="btn btn-success">Save Changes</button>
          <a href={`/goals/${session.goalId}`} class="btn btn-warning">Cancel</a>
        </div>
      </form >
    </>
  )
}
