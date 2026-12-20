function TaskItem({ task, deleteTask, toggleTask }) {
    return <li><span onClick={() => toggleTask(task.id)}
      className={task.done ? "done" : ""}
    >{task.text}</span><button className="delete" onClick={() => deleteTask(task.id)}>X</button>
    </li>
}
export default TaskItem;