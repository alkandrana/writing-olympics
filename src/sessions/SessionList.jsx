export default function SessionList({ sessions, goalId = null }) {
  const mllsInMinute = 60000;
  const url = import.meta.env.VITE_API_URL;

  function formatTime(timeStr) {
    if (timeStr) {
      const date = new Date(timeStr);
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return null;
  }

  function getDuration(session) {
    if (!session.startTime || !session.stopTime) {
      return 0;
    }
    const stop = new Date(session.stopTime);
    const start = new Date(session.startTime);
    const milliseconds = stop - start;
    return milliseconds > 0 ? milliseconds / mllsInMinute : 0;
  }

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

  return (
    <>
      <h3>Session List</h3>
      <table className="table table-dark table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Start Time</th>
            <th>Stop Time</th>
            <th>Words Written</th>
            <th>Duration</th>
            <th>WPM</th>
            {/* <th>Scene</th> */}
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sessions &&
            sessions.map((ses) => (
              <tr key={ses.id}>
                <td>{ses.code}</td>
                <td>{ses.date}</td>
                <td>{formatTime(ses.startTime)}</td>
                <td>{formatTime(ses.stopTime)}</td>
                <td>{ses.words.toLocaleString()}</td>
                <td>{Math.round(getDuration(ses))}</td>
                <td>
                  {getDuration(ses) > 0
                    ? Math.round(ses.words / getDuration(ses))
                    : 0}
                </td>
                {/* <td>{ses.scene.code}</td> */}
                <td>{ses.type}</td>
                <td>
                  <a href={`/sessions/${ses.id}`}>View</a>&nbsp;|&nbsp;
                  <a href={`/sessions/edit/${ses.id}`}>Edit</a>&nbsp;|&nbsp;
                  {ses.goalId ? (<a
                      href={`/sessions/delete/${ses.id}`}
                      className="link-danger"
                  >
                    Remove
                  </a>) : (
                      <button className="btn btn-link" onClick={() => handleUpdateGoal(ses.id, goalId)}>Add Session</button>
                    )}


                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  );
}
