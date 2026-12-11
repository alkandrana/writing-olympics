import { useState, useEffect } from "react";

export default function Goals() {
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const fetchGoals = async () => {
      const res = await fetch("http://localhost:5088/goals", {
        method: "GET",
        credentials: "include",
      });
      if (res.ok) {
        const goals = await res.json();
        setGoals(goals);
        console.log(goals);
      } else {
        console.log(`An error occurred: ${res.status}`);
      }
    };

    fetchGoals();
  }, []);

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  return (
    goals && (
      <>
        <div className="row">
          <h1 className="col">Goals:</h1>
          <a href="/goals/add" className="col-2 btn btn-success align-self-end">
            Create New
          </a>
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
                        Start Date: {formatDate(g.startDate)}
                      </li>
                      <li className="list-group-item bg-info">
                        End Date: {formatDate(g.deadline)}
                      </li>
                      <li className="list-group-item bg-info">
                        Target Word Count: {g.target.toLocaleString()}
                      </li>
                    </ul>
                    <a href={`/goals/${g.id}`} className="card-link">
                      View Details
                    </a>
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
