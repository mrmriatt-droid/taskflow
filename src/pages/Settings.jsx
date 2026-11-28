import "../styles/Settings.css";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useState, useEffect } from "react";
import useTheme from "../hooks/useTheme";
import * as XLSX from "xlsx";
function Settings() {
  const navigate = useNavigate();
  const { user, updateUserName } = useAuth();

  const [name, setName] = useState(user?.displayName || "");
  const [message, setmessage] = useState("");
  const [saving, setSaving] = useState(false);

  const { theme, toggleTheme } = useTheme();

  const [showCompleted, setShowCompleted] = useState(
    localStorage.getItem(`showCompleted_${user?.uid}`) !== "false",
  );
  const [sortOrder, setSortOrder] = useState(
    localStorage.getItem(`sortOrder_${user?.uid}`) || "newest",
  );

  function handleShowCompleted(value) {
    setShowCompleted(value);
    localStorage.setItem(`showCompleted_${user.uid}`, value);
  }

  function handleSortOrder(value) {
    setSortOrder(value);
    localStorage.setItem(`sortOrder_${user.uid}`, value);
  }

  useEffect(() => {
    if (!user) return;

    setShowCompleted(
      localStorage.getItem(`showCompleted_${user.uid}`) !== "false",
    );

    setSortOrder(localStorage.getItem(`sortOrder_${user.uid}`) || "newest");
  }, [user]);

  async function handleSaveProfile(e) {
    e.preventDefault();

    if (!name) {
      setmessage("Name cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      await updateUserName(name.trim());
      setmessage("Profile updated successfully!");
    } catch (error) {
      console.error("Profile update error:", error);
      setmessage("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  function handleExport() {
    if (!user) return;
    const projects = JSON.parse(
      localStorage.getItem(`projects_${user.uid}`) || "[]",
    );

    const tasks = JSON.parse(localStorage.getItem(`tasks_${user.uid}`) || "[]");

    // إنشاء ملف Excel
    const workbook = XLSX.utils.book_new();

    // ورقة المشاريع
    const projectsSheet = XLSX.utils.json_to_sheet(projects);

    const tasksWithProjectName = tasks.map((task) => {
      const project = projects.find(
        (project) => String(project.id) === String(task.projectId),
      );

      return {
        id: String(task.id),
        title: task.title,
        status: task.status,
        projectName: project ? project.name : "Unknown Project",
      };
    });

    // ورقة المهام
    const tasksSheet = XLSX.utils.json_to_sheet(tasksWithProjectName);

    // إضافة الأوراق إلى الملف
    XLSX.utils.book_append_sheet(workbook, projectsSheet, "Projects");
    XLSX.utils.book_append_sheet(workbook, tasksSheet, "Tasks");

    // تحميل الملف
    XLSX.writeFile(workbook, "TaskFlow-Backup.xlsx");
  }

  function handleClearData() {
    if (!user) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all your projects and tasks? This action cannot be undone.",
    );

    if (!confirmed) return;

    localStorage.removeItem(`projects_${user.uid}`);
    localStorage.removeItem(`tasks_${user.uid}`);

    window.location.reload();
  }

  return (
    <section className="dashboard-content settings-page">
      <h1>Settings</h1>
      <p>Customize your TaskFlow experience.</p>

      <div className="settings-section">
        <h2>Profile Settings</h2>
        <p>Manage your personal information.</p>

        <form onSubmit={handleSaveProfile}>
          <label htmlFor="profile-name">Display Name</label>

          <input
            id="profile-name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>

          {message && <p>{message}</p>}
        </form>
      </div>

      <div className="settings-section">
        <h2>Appearance</h2>
        <p>Customize the look of your application.</p>
        <div className="theme-option">
          <span>Dark Mode</span>

          <button onClick={toggleTheme}>
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>

      <div className="settings-section">
        <h2>Task Preferences</h2>
        <p>Choose how your tasks are displayed.</p>
        <div className="theme-option">
          <span>Show Completed Tasks</span>
          <input
            type="checkbox"
            checked={showCompleted}
            onChange={(e) => handleShowCompleted(e.target.checked)}
          />
        </div>

        <div className="theme-option">
          <label htmlFor="sort-order">Sort Tasks</label>

          <select
            id="sort-order"
            value={sortOrder}
            onChange={(e) => handleSortOrder(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      <div className="settings-section">
        <h2>Data Management</h2>
        <p>Manage your saved application data.</p>
        <div className="data-actions">
          <button className="export-button" onClick={handleExport}>
            Export Backup
          </button>
          <button className="clear-button" onClick={handleClearData}>
            Clear All Data
          </button>
        </div>
      </div>

      <div className="logout-section">
        <button onClick={handleLogout} className="logout-button">
          Log Out
        </button>
      </div>
    </section>
  );
}

export default Settings;
