import { useContext, useMemo } from "react";
import { TaskContext } from "../context/TaskContext";
import "../styles/TaskStats.css";
function TaskStats() {
  const { tasks } = useContext(TaskContext);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.status === "done").length;

    return {
      total,
      todo: tasks.filter((task) => task.status === "todo").length,
      completed,
      progress: total === 0 ? 0 : Math.round((completed / total) * 100),
    };
  }, [tasks]);

  return (
    <div className="task-stats">
      <div className="stat-card">
        <h3>Total Tasks</h3>
        <p>{stats.total}</p>
      </div>
      <div className="stat-card">
        <h3>To Do</h3>
        <p>{stats.todo}</p>
      </div>
      <div className="stat-card">
        <h3>Completed</h3>
        <p>{stats.completed}</p>
      </div>

      <div className="overall-progress">
        <div className="progress-header">
          <h3>Overall Progress</h3>
          <span>{stats.progress}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${stats.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
export default TaskStats;
