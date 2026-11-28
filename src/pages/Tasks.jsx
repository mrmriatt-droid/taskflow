
import TaskList from "../components/TaskList";
import AddTask from "../components/AddTask";

function Tasks() {
  return (
    <section className="dashboard-content">
      <h1>My Tasks</h1>
      <p>Manage all your tasks here.</p>
      <AddTask />
      <TaskList />
    </section>
  );
}

export default Tasks;