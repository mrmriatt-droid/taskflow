
import TaskStats from "../components/TaskStats";
import { useContext, useMemo, useState, useEffect } from "react";
import { TaskContext } from "../context/TaskContext";
import useAuth from "../hooks/useAuth";

function Dashboard() {
  const { tasks } = useContext(TaskContext);
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [showCompleted, setShowCompleted] = useState(true);

  // تحميل المشاريع وتفضيلات المستخدم
  useEffect(() => {
    if (!user) {
      setProjects([]);
      setShowCompleted(true);
      return;
    }

    const savedProjects = localStorage.getItem(
      `projects_${user.uid}`
    );

    setProjects(savedProjects ? JSON.parse(savedProjects) : []);

    const savedPreference = localStorage.getItem(
      `showCompleted_${user.uid}`
    );

    setShowCompleted(savedPreference !== "false");
  }, [user]);

  // آخر 5 مهام
  const recentTasks = useMemo(() => {
    const visibleTasks = showCompleted
      ? tasks
      : tasks.filter((task) => task.status !== "done");

    return [...visibleTasks]
      .sort((a, b) => Number(b.id) - Number(a.id))
      .slice(0, 5);
  }, [tasks, showCompleted]);

  return (
    <section className="dashboard-content">
      <h1>Welcome to TaskFlow</h1>
      <p>Manage your projects and tasks in one place.</p>

      <TaskStats />

      {/* Recent Tasks */}
      <div className="recent-tasks">
        <h2>Recent Tasks</h2>

        {recentTasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <div className="recent-tasks-list">
            {recentTasks.map((task) => (
              <div className="recent-task-item" key={task.id}>
                <span>{task.title}</span>

                <span className={`task-status ${task.status}`}>
                  {task.status === "done" ? "Completed" : "To Do"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My Projects */}
      <div className="my-projects">
        <div className="my-projects-header">
          <h2>My Projects</h2>
          <span>{projects.length} Projects</span>
        </div>

        <div className="my-projects-list">
          {projects.length === 0 ? (
            <p>No projects yet.</p>
          ) : (
            projects.map((project) => {
              const projectTasks = tasks.filter(
                (task) =>
                  String(task.projectId) === String(project.id)
              );

              const completed = projectTasks.filter(
                (task) => task.status === "done"
              ).length;

              const progress =
                projectTasks.length === 0
                  ? 0
                  : Math.round(
                      (completed / projectTasks.length) * 100
                    );

              return (
                <div className="my-project-card" key={project.id}>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="project-task-info">
                    <span>{projectTasks.length} Tasks</span>
                    <span>{progress}%</span>
                  </div>

                  <div className="project-progress-bar">
                    <div
                      className="project-progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
