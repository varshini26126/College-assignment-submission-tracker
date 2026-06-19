 import React, { useState ,useEffect} from "react";
 import "./App.css";
function App() {
  const [assignment, setAssignment] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});
  const [search, setSearch] = useState("");
  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  const addAssignment = () => {
    if (assignment && subject && dueDate) {
      const newTask = {
        assignment,
        subject,
        dueDate,
        status: "Pending",
      };

      setTasks([...tasks, newTask]);

      setAssignment("");
      setSubject("");
      setDueDate("");
    } else {
      alert("Please fill all fields");
    }
  };
   
     const completeAssignment = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].status =
      updatedTasks[index].status === "Pending"
        ? "Completed"
        : "Pending";

    setTasks(updatedTasks);
  };

  const deleteAssignment = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const filteredTasks = tasks.filter((task) =>
    task.assignment.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <div
    style={{
      padding: "30px",
      fontFamily: "Times New Roman",
    }}
  >
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        College Assignment Submission Tracker
      </h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Assignment Name"
          value={assignment}
          onChange={(e) => setAssignment(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <button onClick={addAssignment}>
          Add Assignment
        </button>
      </div>

      <input
        type="text"
        placeholder="Search Assignment"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          width: "250px",
          marginBottom: "20px",
        }}
      />

      <h2>Assignment List</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>Assignment</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredTasks.map((task, index) => (
            <tr key={index}>
              <td>{task.assignment}</td>
              <td>{task.subject}</td>
              <td>{task.dueDate}</td>
             <td
  className={
    task.status === "Completed"
      ? "completed"
      : "pending"
  }
>
  {task.status}
</td>
              <td>
                <button
                  onClick={() => completeAssignment(index)}
                  style={{ marginRight: "5px" }}
                >
                  Complete
                </button>

                <button
                  onClick={() => deleteAssignment(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;