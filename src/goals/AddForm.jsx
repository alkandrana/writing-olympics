import { useNavigate } from "react-router-dom";
export default function AddForm() {
  const navigate = useNavigate();

  const handleAddGoal = async (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const formData = new FormData(target);
    const newGoal = Object.fromEntries(formData.entries());
    console.log(newGoal);
    // newGoal.startDate = new Date(`${newGoal.startDate}T00:00:00`).toISOString();
    // newGoal.deadline = new Date(`${newGoal.deadline}T00:00:00`).toISOString();
    newGoal.target = Number(newGoal.target);
    const res = await fetch("http://localhost:5088/goals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(newGoal),
    });
    if (res.ok) {
      console.log("Goal created successfully.");
      navigate("/goals");
    } else {
      try {
        const content = await res.json();
        console.log(`Request returned message: `, content);
      } catch (e) {
        console.log("Response could not be read or no response returned: ", e);
        console.log(`Response status: ${res.status}`);
      }
    }
  };
  return (
    <>
      <h1>Edit Goal</h1>
      <form onSubmit={handleAddGoal}>
        <div>
          <label htmlFor="name">Title</label>
          <input type="text" name="name" id="name" />
        </div>
        <div>
          <label htmlFor="code">Goal ID</label>
          <input type="text" name="code" id="code" />
        </div>
        <div>
          <label htmlFor="startDate">Start Date</label>
          <input type="date" name="startDate" id="startDate" />
        </div>
        <div>
          <label htmlFor="deadline">End Date</label>
          <input type="date" name="deadline" id="deadline" />
        </div>

        <div>
          <label htmlFor="target">Goal Target</label>
          <input type="number" name="target" id="target" />
        </div>

        <div>
          <button type="submit">Save Changes</button>
        </div>
      </form>
    </>
  );
}
