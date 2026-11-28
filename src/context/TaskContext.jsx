import { createContext, useReducer, useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";

export const TaskContext = createContext();

//دالة reducer
function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, action.payload];

    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);

    case "UPDATE_TASK":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, status: task.status === "todo" ? "done" : "todo" }
          : task,
      );

    case "EDIT_TASK":
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, title: action.payload.title }
          : task,
      );

    case "SET_TASKS":
      return action.payload;

    case "DELETE_PROJECT_TASKS":
      return state.filter((task) => task.projectId !== action.payload);

    default:
      return state;
  }
}
// نعرضها
function TaskProvider({ children }) {
  const { user, loading } = useAuth();

  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [loadedUserId, setLoadedUserId] = useState(null);

  // تحميل مهام المستخدم
  useEffect(() => {
    if (loading) return;

    if (!user) {
      dispatch({ type: "SET_TASKS", payload: [] });
      setLoadedUserId(null);
      return;
    }

    const savedTasks = localStorage.getItem(`tasks_${user.uid}`);

    dispatch({
      type: "SET_TASKS",
      payload: savedTasks ? JSON.parse(savedTasks) : [],
    });

    setLoadedUserId(user.uid);
  }, [user, loading]);

  // حفظ مهام المستخدم
  useEffect(() => {
    if (!user || loadedUserId !== user.uid) return;

    localStorage.setItem(`tasks_${user.uid}`, JSON.stringify(tasks));
  }, [tasks, user, loadedUserId]);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
export default TaskProvider;
