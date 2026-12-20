import { useState, useEffect } from "react";
import TaskItem from "./TaskItem";
function App() {
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  })
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const unDoneTasks = tasks.filter((task) => task.done === false);
  const doneTasks = tasks.filter((task) => task.done === true);
  let visibleTasks = tasks;
  let count = "";
  let message="";
  if (tasks.length > 0) {
    if (unDoneTasks.length === 0) {
      count = "All tasks done";
    }
    else if (unDoneTasks.length === 1) {
      count = "1 task left";
    }
    else {
      count = unDoneTasks.length + " tasks left";
    }
  }
  function addTask() {
    if (newTask.trim() === "") {
      return;
    }
    setTasks([...tasks, { id: crypto.randomUUID(), text: newTask.trim(), done: false }]);
    setNewTask("");
  }
  function deleteTask(n) {
    setTasks(tasks.filter((task) => task.id !== n));
  }
  function toggleTask(n) {
    setTasks(tasks.map((task) => task.id === n ? { ...task, done: !task.done } : task));
  }
  function clearCompleted() {
    setTasks(tasks.filter((task) => task.done === false));
  }
  if (filter === "all" ||tasks.length ===0) {
    visibleTasks = tasks;
    if (visibleTasks.length===0){
      message="No tasks yet";
    }
  }
  else if (filter === "active") {
    visibleTasks = unDoneTasks;
    if (visibleTasks.length===0){
      message="No active tasks";
    }
  }
  else if (filter === "done" ) {
    visibleTasks = doneTasks;
    if (visibleTasks.length===0){
      message="No done tasks";
    }
  }
  return (
    <div className="card">
      <h1> My To Do List</h1>
      <div className="input-row">
        <input value={newTask} onChange={(event) => setNewTask(event.target.value)} onKeyDown={(event) => {
          if (event.key === "Enter") {
            addTask();
          }
        }} type="text"
          placeholder="Enter a task..." aria-label="My input tasks" />
        <button className="add" onClick={addTask}>Add</button>
      </div>
      <div className="filters">
        <button onClick={() => setFilter("all")} className= {filter==="all" ? "active": ""}>All</button>
        <button onClick={() => setFilter("active")} className= {filter==="active" ? "active": ""}>Active</button>
        <button onClick={() => setFilter("done")} className= {filter==="done" ? "active": ""}>Done</button>
      </div>
      {visibleTasks.length === 0 ? <p className="empty">{message}</p> :
        <ul>{
          visibleTasks.map((task) => <TaskItem key={task.id} task={task} deleteTask={deleteTask} toggleTask={toggleTask} />)
        }
        </ul>}
      <p className="count">{count}</p>
      {doneTasks.length > 0 && <button className="clear" onClick={clearCompleted}>Clear completed</button>}
    </div>
  )
}

export default App