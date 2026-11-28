
import { useParams, Link } from "react-router-dom";
import useTasks from "../hooks/useTasks";
import { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";
import "../styles/ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();
  const { tasks, dispatch } = useTasks();
  const { user, loading: authLoading } = useAuth();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [showCompleted, setShowCompleted] = useState(true);

  // تحميل المشاريع
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setProjects([]);
      setLoading(false);
      return;
    }

    const savedProjects = localStorage.getItem(
      `projects_${user.uid}`
    );

    setProjects(savedProjects ? JSON.parse(savedProjects) : []);
    setLoading(false);
  }, [user, authLoading]);

  // قراءة تفضيل إظهار المهام المكتملة
  useEffect(() => {
    if (!user) return;

    const savedPreference = localStorage.getItem(
      `showCompleted_${user.uid}`
    );

    setShowCompleted(savedPreference !== "false");
  }, [user]);

  // مهام المشروع الحالي
  const projectTasks = tasks.filter(
    (task) => String(task.projectId) === String(id)
  );

  const project = projects.find(
    (item) => String(item.id) === String(id)
  );

  // البحث والفلترة وإخفاء المهام المكتملة
  const filteredTasks = projectTasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesVisibility =
      showCompleted || task.status !== "done";

    const matchesFilter =
      filter === "all" ||
      (filter === "todo" && task.status === "todo") ||
      (filter === "completed" && task.status === "done");

    return matchesSearch && matchesVisibility && matchesFilter;
  });

  // حذف مهمة
  function handleDelete(taskId) {
    dispatch({
      type: "DELETE_TASK",
      payload: taskId,
    });
  }

  // تغيير حالة المهمة
  function handleUpdate(taskId) {
    dispatch({
      type: "UPDATE_TASK",
      payload: taskId,
    });
  }

  // تعديل المهمة
  function handleEdit(taskId) {
    if (!newTitle.trim()) return;

    dispatch({
      type: "EDIT_TASK",
      payload: {
        id: taskId,
        title: newTitle.trim(),
      },
    });

    setEditingId(null);
    setNewTitle("");
  }

  if (authLoading || loading) return <p>Loading...</p>;

  if (!project) return <h2>Project not found</h2>;

  return (
    <section className="dashboard-content project-details">
      <div className="project-header">
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>

      <div className="tasks-section">
        <h2>Project Tasks</h2>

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

        <div className="project-tasks-list">
          {filteredTasks.map((task) => (
            <div className="project-task-card" key={task.id}>
              <div className="task-info">
                {editingId === task.id ? (
                  <div className="task-edit-form">
                    <input
                      className="task-edit-input"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />

                    <button
                      className="task-save"
                      onClick={() => handleEdit(task.id)}
                    >
                      Save
                    </button>

                    <button
                      className="task-cancel"
                      onClick={() => {
                        setEditingId(null);
                        setNewTitle("");
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <h3>{task.title}</h3>

                    <span className={`task-status ${task.status}`}>
                      {task.status === "todo" ? "To Do" : "Completed"}
                    </span>
                  </>
                )}
              </div>

              <div className="task-actions">
                {editingId !== task.id && (
                  <>
                    <button
                      className="task-edit"
                      onClick={() => {
                        setEditingId(task.id);
                        setNewTitle(task.title);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="task-update"
                      onClick={() => handleUpdate(task.id)}
                    >
                      Change Status
                    </button>

                    <button
                      className="task-delete"
                      onClick={() => handleDelete(task.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <p className="empty-project-tasks">
              No tasks found.
            </p>
          )}
        </div>

        {/* الرجوع إلى المشاريع */}
        <Link to="/projects" className="back-to-projects">
          ← Back to Projects
        </Link>
      </div>
    </section>
  );
}

export default ProjectDetails;
