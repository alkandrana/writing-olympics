import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function EditGoal() {
  const { goalId } = useParams();
  const [goal, setGoal] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGoal = async () => {
      const res = await fetch(`https://localhost:5088/goals/${goalId}`, {
        credentials: "include",
      });
      try {
        const content = await res.json();
        if (res.ok) {
          setGoal(content);
          console.log(content);
        }
      } catch (e) {
        console.log(`Error: ${e} - unable to read response content or response doesn't exist.`);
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
    console.log(goal);
    const body = [];
    for (let key in goal) {
      body.append({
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
    };

    const res = await fetch(`http://localhost:5088/goals/${goalId}`, options);
    try {
      const content = await res.json();
      if (res.ok) {
        console.log("Goal updated successfully: ", content);
        navigate(`/goals/${goalId}`);
      } else {
        console.log("An error occurred: ", res.status, content);
      }
    } catch (e) {
      console.log("Could not read response message or no message returned: ", e);
      console.log("Request status: ", res.status);
    }
  };

  return (
    <>
      <h1>Edit Goal {goal.title}</h1>
      <form onSubmit={handleEditGoal}>
        <div>
          <label htmlFor="title">Title</label>
          <input type="text" name="title" id="title" defaultValue={goal.title} />
          <br />
        </div>
        <div>
          <label htmlFor="startDate">Start Date</label>
          <input type="text" name="startDate" id="startDate" value={goal.startDate} />
          <br />
        </div>
        <div>
          <label htmlFor="deadline">End Date</label>
          <input type="text" name="deadline" id="deadline" value={goal.deadline} />
        </div>

        <div>
          <label htmlFor="target">Goal Target</label>
          <input type="number" name="target" id="target" defaultValue={goal.target} />
          <br />
        </div>

        <div>
          <button type="submit" class="btn btn-success">
            Save Changes
          </button>
          <a href={`/goals/${goal.id}`} class="btn btn-warning">
            Cancel
          </a>
        </div>
      </form>
    </>
  );
}
