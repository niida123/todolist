import { useState } from "react";
import "../styles/theme.css";

function TaskForm({ onTaskCreated }) {
    const [form, setForm] = useState({
        title: "",
        description: "",
        priority: "medium",
        status: "pending",
        due_date: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await onTaskCreated(form);

        setForm({
            title: "",
            description: "",
            priority: "medium",
            status: "pending",
            due_date: "",
        });
    };

    return (
        <div className="card task-form-card">
            <h2>Add a new task</h2>

            <form onSubmit={handleSubmit}>
                <div className="task-form__grid">
                    <div className="form-field">
                        <label className="form-label" htmlFor="task-title">
                            Title
                        </label>
                        <input
                            id="task-title"
                            className="form-input"
                            type="text"
                            name="title"
                            placeholder="e.g. Finish quarterly report"
                            value={form.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="task-description">
                            Description
                        </label>
                        <textarea
                            id="task-description"
                            className="form-textarea"
                            name="description"
                            placeholder="Add any extra details (optional)"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-field" style={{ marginBottom: 0 }}>
                            <label className="form-label" htmlFor="task-priority">
                                Priority
                            </label>
                            <select
                                id="task-priority"
                                className="form-select"
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div className="form-field" style={{ marginBottom: 0 }}>
                            <label className="form-label" htmlFor="task-status">
                                Status
                            </label>
                            <select
                                id="task-status"
                                className="form-select"
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-field" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="task-due-date">
                            Due date
                        </label>
                        <input
                            id="task-due-date"
                            className="form-input"
                            type="date"
                            name="due_date"
                            value={form.due_date}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="task-form__actions">
                    <button type="submit" className="btn btn-primary">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M12 5v14M5 12h14"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                        </svg>
                        Add Task
                    </button>
                </div>
            </form>
        </div>
    );
}

export default TaskForm;
