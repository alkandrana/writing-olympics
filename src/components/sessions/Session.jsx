import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "../ui/Card.jsx";

export default function Session() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const url = import.meta.env.VITE_API_URL;
  useEffect(() => {
    const fetchSession = async (sessionId, apiUrl) => {
      const res = await fetch(`${apiUrl}/sessions/${sessionId}`, {
        credentials: "include",
      });
      if (res.ok) {
        const content = await res.json();
        setSession(content);
        console.log("Successfully fetched session: ", content);
      } else {
        console.log("An error occurred: ", res.status);
      }
    };
    fetchSession(sessionId, url);
  }, []);

  function displaySession(session) {
    let codeIndex = session.scene.code.indexOf("-");
    let pcode = session.scene.code.slice(0, codeIndex);
    return {
      id: session.id,
      code: session.code,
      date: session.date,
      start: session.startTime ? new Date(session.startTime).toLocaleTimeString() : "",
      stop: session.stopTime ? new Date(session.stopTime).toLocaleTimeString() : "",
      scene: `${pcode.toUpperCase()} ${session.scene.name}`,
      type: session.type,
      comments: session.comments
    }
  }


  return (
    session && (
      <>
        <div className="row bg-dark rounded p-3 w-100 mx-auto mt-5">
          <h1 className="bg-dark p-2 col">Session {session.code} Details</h1>
          <Link to={`/goals/${session.goalId}`} className="p-3 col-2">
            Back to Goal
          </Link>
        </div>
        <Card record={displaySession(session)} recordType={"session"} title={`${session.date} in ${session.scene.code}`} />
      </>
    )
  );
}
