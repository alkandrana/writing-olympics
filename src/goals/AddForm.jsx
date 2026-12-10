export default function AddForm() {
  const handleAddGoal = async (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const formData = new FormData(target);
    const newGoal = Object.fromEntries(formData.entries());
    console.log(newGoal);
    const res = await fetch("http://localhost:5088/goals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });
    try {
      const content = await res.json();
      console.log(`Request returned message: ${content}`);
    } catch (e) {
      if (e == TypeError) {
        console.log("Response could not be read or no response returned.");
        console.log(`Response status: ${res.status}`);
      }
    }
  };
  return (
    <>
      <h1>Edit Goal</h1>
      <form onSubmit={handleAddGoal}>
        <div>
          <label htmlFor="title">Title</label>
          <input type="text" name="title" id="title" />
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
