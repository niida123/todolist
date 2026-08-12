import { useState,useRef  } from "react";
import "../styles/theme.css";

function formatDueDate(dateString) {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString(undefined, {
        month: "short", day: "numeric", year: "numeric",
    });
}

function toDateInputValue(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toISOString().split("T")[0]; // "YYYY-MM-DD"
}

function TaskItem({ task, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({
        title: task.title,
        description: task.description || "",
        priority: task.priority,
        status: task.status,
        due_date: toDateInputValue(task.due_date)
    });

    const isCompleted = task.status === "completed";
    const dueDate = formatDueDate(task.due_date);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setSaving(true);
        await onUpdate(task.id, form);
        setSaving(false);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setForm({
            title: task.title,
            description: task.description || "",
            priority: task.priority,
            status: task.status,
            due_date: toDateInputValue(task.due_date),
        });
        setIsEditing(false);
    };
    const dueDateRef = useRef(null);
    const openDatePicker = () => {
        if (dueDateRef.current?.showPicker) {
            dueDateRef.current.showPicker();
        } else {
            dueDateRef.current?.focus();
        }
    };

    if (isEditing) {
        return (
            <div className={`card task-item task-item--priority-${form.priority}`}>
                <div className="task-item__body" style={{ width: "100%" }}>
                    <div className="form-field">
                        <label className="form-label">Title</label>
                        <input
                            className="form-input"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-textarea"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-row" style={{ marginBottom: 14 }}>
                        <div className="form-field" style={{ marginBottom: 0 }}>
                            <label className="form-label">Priority</label>
                            <select
                                name="priority"
                                className="form-select"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        <div className="form-field" style={{ marginBottom: 0 }}>
                            <label className="form-label">Status</label>
                            <select
                                name="status"
                                className="form-select"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-field" style={{ marginBottom: 14 }}>
                        <label className="form-label">Due date</label>
                        <div className="date-input-wrap" onClick={openDatePicker}>
                            <svg className="date-input-icon" width="15" height="15" viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                                <path d="M3 10h18M8 2v4M16 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            <input
                                ref={dueDateRef}
                                type="date"
                                className="form-input date-input"
                                name="due_date"
                                value={form.due_date}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                        <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={handleSave}
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save"}
                        </button>
                        <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={handleCancel}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={
                "card task-item" +
                ` task-item--priority-${task.priority}` +
                (isCompleted ? " task-item--completed" : "")
            }
        >
            <div className="task-item__body">
                <div className="task-item__top">
                    <h3 className="task-item__title">{task.title}</h3>
                </div>

                {task.description && (
                    <p className="task-item__desc">{task.description}</p>
                )}

                <div className="task-item__meta">
                    <span className={`badge badge--priority-${task.priority}`}>
                        {task.priority} priority
                    </span>
                    <span className={`badge badge--status-${task.status}`}>
                        {task.status === "in_progress" ? "In Progress" : task.status}
                    </span>
                    {dueDate && <span className="badge badge--date">{dueDate}</span>}
                </div>
            </div>

            <div className="task-item__actions" style={{ display: "flex", gap: 6 }}>
                <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setIsEditing(true)}
                    aria-label={`Edit task ${task.title}`}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    Edit
                </button>
                <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(task.id)}
                    aria-label={`Delete task ${task.title}`}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskItem;