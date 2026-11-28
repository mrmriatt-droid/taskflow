import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import MainLayout from "./pages/MainLayout";
import NotFound from "./pages/NotFound";
import ProjectDetails from "./pages/ProjectDetails";
import Settings from "./pages/Settings";
import Register from "./pages/Register";
import Login from "./pages/Login";

import AuthProvider from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import TaskProvider from "./context/TaskContext";
import ThemeProvider from "./context/ThemeContext";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <ThemeProvider>
          <BrowserRouter>
            <Routes>
              {/* الصفحات العامة  */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* الصفحات المحمية  */}
              <Route
                element={
                  <ProtectedRoute>
                    <MainLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<Dashboard />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </TaskProvider>
    </AuthProvider>
  );
}
export default App;
