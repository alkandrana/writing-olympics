import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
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
        <Card record={displaySession(session)} recordType={"session"} title={`${session.date} in ${session.scene.code}`} />
      </>
    )
  );
}
