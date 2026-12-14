import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SessionList from "./SessionList.jsx";
import Action from "../ui/Actions.jsx";

export default function Sessions() {
  const {goalId} = useParams();
  const [sessions, setSessions] = useState([]);
  const [sesChange, setSesChange] = useState(false);
  const navigate = useNavigate();
  const url = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchSessions = async () => {
      const res = await fetch(`${url}/sessions`, { credentials: "include" });
      if (res.ok) {
        let content = await res.json();
        content = content.filter(ses => !ses.goalId)
        content.sort((a, b) => b.date.localeCompare(a.date));
        setSessions(content);
        setSesChange(false);
        console.log("Successfully fetched all sessions: ", content);
      } else if (res.status === 401) {
        console.log("Authentication expired. Redirecting to login...");
        navigate("/account/login");
      } else {
        console.log("An error occurred while fetching sessions: ", res.status);
        try {
          const content = await res.json();
          console.log("Error message: ", content);
        } catch (e) {
          console.log(
            "Response could not be parsed or no response returned: ",
            e,
          );
        }
      }
    };
    fetchSessions();
  }, [sesChange]);

  const handleSearch = (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const formData = new FormData(target);
    const searchKeys = Object.fromEntries(formData.entries());
    let filteredSessions = sessions;
    console.log("Search terms: ", searchKeys);
    if (searchKeys.type) {
      const terms = searchKeys.type.split(" ");
      console.log("Extracting search terms: ", terms);
      filteredSessions = filteredSessions.filter((s) => {
        let result = false;
        for (let t of terms) {
          if (s.type.toLowerCase() === t.toLowerCase()) {
            result = true;
          }
        }
        return result;
      });
    }
    // if (searchKeys.project) {
    //   filteredSessions = filteredSessions.filter((s) =>
    //     s.scene.project.code
    //       .toLowerCase()
    //       .includes(searchKeys.project.toLowerCase()),
    //   );
    // }
    if (searchKeys.date) {
      const date = new Date(searchKeys.date);
      if (Number.isNaN(date.getTime())) {
        console.log(
          "Invalid date format. Make sure date matches all or part of an ISO date string: YYYY-MM-DD",
        );
        console.log("Message: ", e);
        return;
      }
      filteredSessions = filteredSessions.filter((s) =>
        s.date.includes(searchKeys.date),
      );
    }
    setSessions(filteredSessions);
  };

  async function handleUpdateGoal(sessionId, goalId) {
    const options = {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify([{
        path: "/goalId",
        op: "replace",
        value: goalId
      }])
    };
    const res = await fetch(`${url}/sessions/${sessionId}`, options);
    if (res.ok) {
      console.log(`Session added to goal ${goalId}`);
      setSesChange(true);
    } else {
      try {
        const content = await res.json();

        console.log("Operation failed: ", res.status, content);

      } catch (error) {
        if (200 <= res.status <= 300) {
          console.log(`Request succeeded (${res.status})`);
        } else {
          console.log(`Request failed without error message (${res.status})`);
        }
        console.log("Error: response could not be parsed or no response given.");
        console.log("Error message: ", error);
      }
    }
  }

  return sessions.length > 0 ? (
    <>
      <div className="row">  
        <form className="col" onSubmit={handleSearch}>
          <label htmlFor="date">Date: </label>
          <input type="text" name="date" id="date" />
          <label htmlFor="type">Type: </label>
          <input type="text" name="type" id="type" />
          {/* <label htmlFor="project">Project Code: </label>
          <input type="text" name="project" id="project" /> */}
          <button type="submit">Search</button>
        </form>
        <a className="col-2" href={`/goals/${goalId}`}>
          Back to Goal
        </a>
      </div>
      <SessionList sessions={sessions} goalId={goalId} updateHandler={handleUpdateGoal} />
    </>
  ) : (
    <SessionList />
  );
}
