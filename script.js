import React, { useState } from "react";

function App() {
  const [assignment, setAssignment] = useState("");
  const [tasks, setTasks] = useState([]);

  const addAssignment = () => {
    if (assignment.trim() !== "") {
      setTasks([...tasks, assignment]);
      setAssignment("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>College Assignment Tracker</h1>

      <input
        type="text"
        placeholder="Enter Assignment Name"
        value={assignment}
        onChange={(e) => setAssignment(e.target.value)}
      />

      <button onClick={addAssignment}>
        Add Assignment
      </button>

      <h2>Assignment List</h2>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;