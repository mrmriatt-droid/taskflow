import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/Projects.css";
import useAuth from "../hooks/useAuth";
import useTasks from "../hooks/useTasks";
import AddProject from "../components/AddProject";
function Projects() {
  const { user, loading } = useAuth();
  const { dispatch } = useTasks();

  const [projectsList, setProjectsList] = useState([]);
  const [loadedUserId, setLoadedUserId] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // تحميل مشاريع المستخدم
  useEffect(() => {
    if (loading) return;

    if (!user) {
      setProjectsList([]);
      setLoadedUserId(null);
      return;
    }

    const savedProjects = localStorage.getItem(`projects_${user.uid}`);

    setProjectsList(savedProjects ? JSON.parse(savedProjects) : []);

    setLoadedUserId(user.uid);
  }, [user, loading]);

  // حفظ مشاريع المستخدم
  useEffect(() => {
    if (!user || loadedUserId !== user.uid) return;

    localStorage.setItem(`projects_${user.uid}`, JSON.stringify(projectsList));
  }, [projectsList, user, loadedUserId]);

  // البحث عن المشاريع
  const filteredProjects = projectsList.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // تعديل مشروع
  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !description.trim()) return;

    setProjectsList(
      projectsList.map((project) =>
        project.id === editingId
          ? {
              ...project,
              name: name.trim(),
              description: description.trim(),
            }
          : project,
      ),
    );

    setEditingId(null);
    setName("");
    setDescription("");
  }

  // حذف مشروع
  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project and its tasks?",
    );

    if (!confirmed) return;

    setProjectsList((currentProjects) =>
      currentProjects.filter((project) => project.id !== id),
    );

    dispatch({
      type: "DELETE_PROJECT_TASKS",
      payload: id,
    });

    if (editingId === id) {
      setEditingId(null);
      setName("");
      setDescription("");
    }
  }

  if (loading || (user && loadedUserId !== user.uid)) {
    return <p>Loading...</p>;
  }

  return (
    <section className="dashboard-content projects-page">
      <h1>My Projects</h1>
      <p>View and manage all your projects.</p>
      <AddProject />
      {/* البحث */}
      <div className="pro-list-header">
      <h2>My Projects</h2>
      <span>{projectsList.length} Projects</span>
      </div>
      <input
        className="project-search"
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* نموذج التعديل */}
      {editingId && (
        <form className="project-form" onSubmit={handleSubmit}>
          <input
            className="project-input"
            type="text"
            placeholder="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="project-input"
            type="text"
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="project-submit" type="submit">
            Update Project
          </button>

          <button
            className="project-cancel"
            type="button"
            onClick={() => {
              setEditingId(null);
              setName("");
              setDescription("");
            }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* قائمة المشاريع */}
      <div className="projects-list">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <h2>{project.name}</h2>
            <p>{project.description}</p>

            <div className="project-actions">
              <Link to={`/projects/${project.id}`} className="project-link">
                View Details
              </Link>

              <button
                className="project-edit"
                onClick={() => {
                  setEditingId(project.id);
                  setName(project.name);
                  setDescription(project.description);
                }}
              >
                Edit
              </button>

              <button
                className="project-delete"
                onClick={() => handleDelete(project.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <p className="empty-projects">
            {searchTerm
              ? "No projects match your search."
              : "No projects yet. Add your first project from Dashboard!"}
          </p>
        )}
      </div>
    </section>
  );
}

export default Projects;
