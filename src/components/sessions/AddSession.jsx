import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function AddSession() {
  const url = import.meta.env.VITE_API_URL;
  const [goals, setGoals] = useState([]);
  const { goalId } = useParams();

  useEffect(() => {
    const fetchGoals = async () => {
      const res = await fetch(`${url}/goals`, { credentials: "include" });
      if (res.ok) {
        const content = await res.json();
        setGoals(content);
        console.log("Successfully fetched all goals: ", content);
      } else {
        console.log("An error occurred while fetching goals: ", res.status);
        try {
          const content = await res.json();
          console.log("Error message: ", content);
        } catch (e) {
          console.log("Response could not be parsed or no response returned: ", e);
        }
      }
    }
    fetchGoals();
  }, []);

  const handleAddSession = async (e) => {
    e.preventDefault();
    const target = currentTarget;
    const formData = new FormData(target);
    const session = Object.fromEntries(formData.entries());
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: session
    }
    const res = fetch(`${url}/sessions`, options);
    try {
      const content = await res.json();
      if (res.ok) {
        console.log("Session successfully added.")
        console.log(content);
      } else {
        console.log("An error occurred: ", res.status, content);
      }
    } catch (e) {
      console.log("Unable to read response message or message doesn't exist: ", e);
      console.log(`Request status: ${res.status}`);
    }
  }

  return goals.length > 0 && (
    <>
      <title >Add a Session</title>
      <h1>Add a New Session</h1>
      <form onSubmit={handleAddSession}>
        <div className="row">
          <div className="col-2">
            <label htmlFor="scene" className="col-form-label">Scene Code</label>
          </div>
          <input type="text" name="sceneId" id="scene" className="col form-control" />

        </div>
        <div className="row">
          <div className="col-2">
            <label className="col-form-label" htmlFor="date">Date</label>
          </div>
          <input type="date" name="date" id="date" className="col form-control" />

        </div>

        <div className="row">
          <div className="col-2">
            <label className="col-form-label" htmlFor="startTime">Start Time</label>
          </div>
          <input type="time" step="1" name="startTime" id="startTime" className="col form-control" />

        </div>
        <div className="row">
          <div className="col-2">
            <label className="col-form-label" htmlFor="endTime">Stop Time</label>
          </div>
          <input type="time" step="1" name="stopTime" id="endTime" className="col form-control" />

        </div>

        <div className="row">
          <div className="col-2">
            <label className="col-form-label" htmlFor="words">Words Written</label>
          </div>
          <input type="number" name="words" id="words" className="col form-control" />
        </div>

        <div className="row">
          <div className="col-2">
            <label className="col-form-label" htmlFor="goalId">Goal</label>
          </div>
          <select name="goalId" id="goalId" defaultValue={goalId} className="col form-control">
            <option value="">select a goal</option>
            {goals.map((g) => (

              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>
        <div>
          <button type="submit" className="btn btn-success">Save</button>
          <a href="/goals/" className="btn btn-warning">Cancel</a>
        </div>
      </form>
    </>
  )
}
