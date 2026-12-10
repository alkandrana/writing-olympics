import { useState, useEffect } from "react";

export default function Goals() {
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const fetchGoals = async () => {
      const res = await fetch("http://localhost:5088/goals", { method: "GET", credentials: "include" });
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

  return (
    goals && (
      <>
        <div class="row">
          <h1 class="col">Goals:</h1>
          <a href="/goals/add" class="col-2 btn btn-success align-self-end">
            Create New
          </a>
        </div>
        {goals.length === 0 ? (
          <h3>No Goals Found</h3>
        ) : (
          <div class="row">
            {goals.map((g) => (
              <div class="col card bg-dark text-light w-50 m-1">
                <div class="card-body">
                  <h5 class="card-title">{g.title}</h5>
                  <p class="card-text bg-info">
                    <ul class="list-group bg-info">
                      <li class="list-group-item bg-info">
                        Start Date:{" "}
                        {g.startDate.getUTCMonth() +
                          1 +
                          "-" +
                          g.startDate.getUTCDate() +
                          "-" +
                          g.startDate.getUTCFullYear()}
                      </li>
                      <li class="list-group-item bg-info">
                        End Date:{" "}
                        {g.deadline.getUTCMonth() +
                          1 +
                          "-" +
                          g.deadline.getUTCDate() +
                          "-" +
                          g.deadline.getUTCFullYear()}
                      </li>
                      <li class="list-group-item bg-info">
                        Target Word Count: {g.target.toLocaleString()}
                      </li>
                    </ul>
                    <a href={`/goals/${g.id}`} class="card-link">
                      View Details
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    )
  );
}
