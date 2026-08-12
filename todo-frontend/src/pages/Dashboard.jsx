import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import "../styles/theme.css";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadTasks = async () => {
        try {
            const response = await api.get("/tasks");

            setTasks(response.data.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    // createTask and deleteTask functions are used to handle task creation and deletion respectively. They make API calls to the backend and update the state accordingly.
    const createTask = async (taskData) => {
        try {
            const response = await api.post(
                "/tasks",
                taskData
            );

            setTasks([
                response.data.data,
                ...tasks,
            ]);

        } catch (error) {
            console.error(error);
        }
    };

    const deleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);

            setTasks(
                tasks.filter((task) => task.id !== id)
            );

        } catch (error) {
            console.error(error);
        }
    };
    // update task function to handle task updates. It makes an API call to the backend and updates the state accordingly.
    const updateTask = async (id, taskData) => {
        try {
            const response = await api.put(`/tasks/${id}`, taskData);

            setTasks(
                tasks.map((task) =>
                    task.id === id ? response.data.data : task
                )
            );
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <Navbar />

            <main className="page-container">
                <div className="page-header">
                    <span className="page-header__eyebrow">Dashboard</span>
                    <h1>Your tasks</h1>
                    <p>Create, track, and manage everything on your plate.</p>
                </div>

                <TaskForm
                    onTaskCreated={createTask}
                />

                {loading ? (
                    <div className="loading-state">
                        <span className="spinner" />
                        Loading tasks...
                    </div>
                ) : (
                    <TaskList
                        tasks={tasks}
                        onDelete={deleteTask}
                        onUpdate={updateTask}
                    />
                )}
            </main>
        </>
    );
}

export default Dashboard;
