import React from "react";

function TaskItem({task, handleDelete, handleUpdate}){

return(
  <div  className="task-item">
            <div className="task-info">
              <h3>{task.title}</h3>
              <span className={`task-status ${task.status}`}>
                {task.status === "todo" ? "To Do" : "Completed"}
              </span>
            </div>

            <div className="task-actions">
              <button
                className="status-btn"
                onClick={() => handleUpdate(task.id)}
              >
                Change Status
              </button>
              <button className="delete-btn" onClick={() => handleDelete(task.id)}>
                Delete
              </button>
            </div>
          </div>
);
}
export default React.memo(TaskItem);
