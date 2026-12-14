import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function EditGoal() {
  const { goalId } = useParams();
  const [goal, setGoal] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGoal = async () => {
      const res = await fetch(`http://localhost:5088/goals/${goalId}`, {
        credentials: "include",
      });
      try {
        const content = await res.json();
        if (res.ok) {
          setGoal(content);
          console.log(content);
        }
      } catch (e) {
        console.log(
          `Error: ${e} - unable to read response content or response doesn't exist.`,
        );
        console.log(`Request status: ${res.status}`);
      }
    };
    fetchGoal();
  }, []);

  const handleEditGoal = async (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const formData = new FormData(target);
    const goal = Object.fromEntries(formData.entries());
    // goal.startDate = new Date(goal.startDate).toISOString();
    // goal.deadline = new Date(goal.deadline).toISOString();
    goal.target = Number(goal.target);
    console.log("Ready to post: ", goal);
    const body = [];
    for (let key in goal) {
      body.push({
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
      body: JSON.stringify(body),
    };

    const res = await fetch(`http://localhost:5088/goals/${goalId}`, options);
    if (res.ok) {
      console.log("Goal updated successfully: ");
      navigate(`/goals/${goalId}`);
    } else {
      try {
        const content = await res.json();
        console.log("An error occurred: ", res.status, content);
      } catch (e) {
        console.log(
          "Could not read response message or no message returned: ",
          e,
        );
        console.log("Request status: ", res.status);
      }
    }
  };

  return (
    goal && (
      <>
        <h1>Edit Goal {goal.title}</h1>
        <form onSubmit={handleEditGoal}>
          <div>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              name="name"
              id="title"
              defaultValue={goal.name}
            />
            <br />
          </div>
          <div>
            <label htmlFor="id">ID</label>
            <input
              type="text"
              name="code"
              id="id"
              defaultValue={goal.code}
            />
            <br />
          </div>
          <div>
            <label htmlFor="startDate">Start Date</label>
            <input
              type="text"
              name="startDate"
              id="startDate"
              defaultValue={goal.startDate}
            />
            <br />
          </div>
          <div>
            <label htmlFor="deadline">End Date</label>
            <input
              type="text"
              name="deadline"
              id="deadline"
              defaultValue={goal.deadline}
            />
          </div>

          <div>
            <label htmlFor="target">Goal Target</label>
            <input
              type="number"
              name="target"
              id="target"
              defaultValue={goal.target}
            />
            <br />
          </div>

          <div>
            <button type="submit" className="btn btn-success">
              Save Changes
            </button>
            <Link to={`/goals/${goal.id}`} className="btn btn-warning">
              Cancel
            </Link>
          </div>
        </form>
      </>
    )
  );
}
