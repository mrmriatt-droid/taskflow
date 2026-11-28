
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/AddProject.css";

function AddProject() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !user) return;

    const savedProjects = localStorage.getItem(
      `projects_${user.uid}`
    );

    const projects = savedProjects
      ? JSON.parse(savedProjects)
      : [];

    const newProject = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
    };

    localStorage.setItem(
      `projects_${user.uid}`,
      JSON.stringify([...projects, newProject])
    );

    setName("");
    setDescription("");

    navigate("/projects");
  }

  if (loading) return <p>Loading...</p>;

  return (
    <form className="add-project" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>

      <input
        type="text"
        placeholder="Project Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Project Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default AddProject;
