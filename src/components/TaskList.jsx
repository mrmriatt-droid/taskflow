import { useState, useMemo, useCallback, useEffect } from "react";
import TaskItem from "./TaskItem";
import useTasks from "../hooks/useTasks";
import useAuth from "../hooks/useAuth";
import "../styles/TaskList.css";

function TaskList() {
  const { tasks, dispatch } = useTasks();
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useAuth();
  const [showCompleted, setShowCompleted] = useState(true);
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    if (!user) return;

    setShowCompleted(
      localStorage.getItem(`showCompleted_${user?.uid}`) !== "false",
    );
    setSortOrder(localStorage.getItem(`sortOrder_${user?.uid}`) || "newest");
  }, [user]);

  const handleDelete = useCallback(
    (id) => {
      dispatch({
        type: "DELETE_TASK",
        payload: id,
      });
    },
    [dispatch],
  );

  const handleUpdate = useCallback(
    (id) => {
      dispatch({
        type: "UPDATE_TASK",
        payload: id,
      });
    },
    [dispatch],
  );
  const [filter, setFilter] = useState("all");

  // الفلترة والبحث ومن الاعدادات الترتيب واخفاء المهام المكتملة
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesSearch = task.title
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

        const matchesFilter =
          filter === "all" ||
          (filter === "todo" && task.status === "todo") ||
          (filter === "completed" && task.status === "done");

        const matchesCompleted = showCompleted || task.status !== "done";

        return matchesSearch && matchesFilter && matchesCompleted;
      })
      .sort((a, b) => (sortOrder === "newest" ? b.id - a.id : a.id - b.id));
  }, [tasks, filter, searchTerm, showCompleted, sortOrder]);

  return (
    <div className="task-list">
      <div className="task-list-header">
        <h2>My Tasks</h2>
        <span>{tasks.length} Tasks</span>
      </div>

      <input
        className="task-search"
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="filter-buttons">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "todo" ? "active" : ""}
          onClick={() => setFilter("todo")}
        >
          To Do
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
      <div className="tasks-container">
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            handleDelete={handleDelete}
            handleUpdate={handleUpdate}
          />
        ))}

        {filteredTasks.length === 0 && (
          <p className="empty-tasks">
            {searchTerm
              ? "No tasks match your search."
              : "No tasks yet. Add your first task!"}
          </p>
        )}
      </div>
    </div>
  );
}
export default TaskList;
