import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGoals = async () => {
      const res = await fetch("http://localhost:5088/goals", {
        method: "GET",
        credentials: "include",
      });
      if (res.ok) {
        const goals = await res.json();
        setGoals(goals);
        console.log("Successfully fetched all goals: ", goals);
      } else if (res.status == 401) {
        setError("Login expired. Redirecting...");
        navigate("/account/login");
      } else {
        console.log(`An error occurred: ${res.status}`);
      }
    };

    fetchGoals();
  }, []);

  return (
    goals && (
      <>
        {error && (<div className="text-danger">{error}</div>)}
        <div className="row">
          <h1 className="col">Goals:</h1>
          <Link to="/goals/add" className="col-2 btn btn-success align-self-end">
            Create New
          </Link>
        </div>
        {goals.length === 0 ? (
          <h3>No Goals Found</h3>
        ) : (
          <div className="row">
            {goals.map((g) => (
              <div key={g.id} className="col card bg-dark text-light w-50 m-1">
                <div className="card-body">
                  <h5 className="card-title">{g.name}</h5>
                  <div className="card-text bg-info">
                    <ul className="list-group bg-info">
                      <li className="list-group-item bg-info">
                        Start Date: {g.startDate}
                      </li>
                      <li className="list-group-item bg-info">
                        End Date: {g.deadline}
                      </li>
                      <li className="list-group-item bg-info">
                        Target Word Count: {g.target.toLocaleString()}
                      </li>
                    </ul>
                    <Link to={`/goals/${g.id}`} className="card-link">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    )
  );
}
