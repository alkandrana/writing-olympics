import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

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

  return (
    session && (
      <>
        <h1 className="bg-dark p-2">Goal {session.code} Details</h1>
        <div className="card mx-auto p-3 bg-dark text-light">
          <h5 className="card-title">{`${session.date} in ${session.scene.code}`}</h5>
          <ul className="card-body list-unstyled">
            <li className="p-1">Date: {session.date}</li>
            <li className="p-1">
              {session.startTime
                ? `Start Time: ${new Date(session.startTime).toLocaleTimeString()}`
                : ""}
            </li>
            <li className="p-1">
              {session.stopTime
                ? `Stop Time: ${new Date(session.stopTime).toLocaleTimeString()}`
                : ""}
            </li>
            <li className="p-1">Words: {session.words.toLocaleString()}</li>
            <li className="p-1">
              Scene: {`${session.scene.code.slice(0, 3)} ${session.scene.name}`}
            </li>
            <li className="p-1">
              Type: {session.type[0].toUpperCase() + session.type.slice(1)}
            </li>
            <li className="p-1">Comments: {session.comments}</li>
            <li className="p-1">
              {" "}
              Actions:{" "}
              <a href={`/goals/delete/${session.id}`} className="link-danger">
                Delete
              </a>{" "}
              <a href={`/goals/edit/${session.id} `} className="link-primary">
                Edit
              </a>
            </li>
          </ul>
        </div>
      </>
    )
  );
}
