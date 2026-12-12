
export default function AddSession() {

  const handleAddSession = async (e) => {
    e.preventDefault();
    const target = currentTarget;
    const formData = new FormData(target);
    const session = Object.fromEntries(formData.entries());
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: session
    }
    const res = fetch("http://localhost:5088/sessions", options);
    try {
      const content = await res.json();
      if (res.ok) {
        console.log("Session successfully added.")
        console.log(content);
      } else {
        console.log("An error occurred: ", res.status, content);
      }
    } catch (e) {
      console.log("Unable to read response message or message doesn't exist: ", e);
      console.log(`Request status: ${res.status}`);
    }
  }

  return (
    <>
      <title >Add a Session</title>
      <h1>Add a New Session</h1>
      <form onSubmit={handleAddSession}>
        <div class="row">
          <div class="col-2">
            <label htmlFor="scene" class="col-form-label">Scene Code</label>
          </div>
          <input type="text" name="sceneId" id="scene" class="col form-control" />

        </div>
        <div class="row">
          <div class="col-2">
            <label class="col-form-label" htmlFor="date">Date</label>
          </div>
          <input type="date" name="date" id="date" class="col form-control" />

        </div>

        <div class="row">
          <div class="col-2">
            <label class="col-form-label" htmlFor="startTime">Start Time</label>
          </div>
          <input type="time" step="1" name="startTime" id="startTime" class="col form-control" />

        </div>
        <div class="row">
          <div class="col-2">
            <label class="col-form-label" htmlFor="endTime">Stop Time</label>
          </div>
          <input type="time" step="1" name="stopTime" id="endTime" class="col form-control" />

        </div>

        <div class="row">
          <div class="col-2">
            <label class="col-form-label" htmlFor="words">Words Written</label>
          </div>
          <input type="number" name="words" id="words" class="col form-control" />
        </div>

        <div class="row">
          <div class="col-2">
            <label class="col-form-label" htmlFor="goalId">Goal</label>
          </div>
          <select name="goalId" id="goalId" class="col form-control">
            <option value="">select a goal</option>
            {goals.map((g) => (

              <option value={g.id}>{g.title}</option>
            ))}
          </select>
        </div>
        <div>
          <button type="submit" class="btn btn-success">Save</button>
          <a href="/goals/" class="btn btn-warning">Cancel</a>
        </div>
      </form>
    </>
  )
}
