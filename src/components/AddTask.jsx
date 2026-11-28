import { useState, useEffect } from "react";
import useTasks from "../hooks/useTasks";
import "../styles/AddTask.css";
import useAuth from "../hooks/useAuth";

function AddTask() {
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [projects, setProjects] = useState([]);
  const { user, loading: authLoading } = useAuth();
  const [projectsLoading, setProjectsLoading] = useState(true);

  const { dispatch } = useTasks();

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setProjects([]);
      setProjectsLoading(false);
      return;
    }

    const savedProjects = localStorage.getItem(`projects_${user.uid}`);

    setProjects(savedProjects ? JSON.parse(savedProjects) : []);
    setProjectsLoading(false);
  }, [user, authLoading]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !projectId) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        title: title.trim(),
        status: "todo",
        projectId: projectId,
      },
    });
    setTitle("");
    setProjectId("");
  }
  if (authLoading || projectsLoading) return <p>Loading...</p>;
  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
        <option value="">Select Project</option>

        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
          </option>
        ))}
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}
export default AddTask;
