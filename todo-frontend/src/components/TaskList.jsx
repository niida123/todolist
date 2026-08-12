import TaskItem from "./TaskItem";
import "../styles/theme.css";

function TaskList({ tasks, onDelete, onUpdate }) {
    return (
        <div>
            {tasks.length === 0 ? (
                <div className="card empty-state">
                    <div className="empty-state__icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <h3>No tasks yet</h3>
                    <p>Add your first task above to get started.</p>
                </div>
            ) : (
                <div className="task-list">
                    {tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onDelete={onDelete}
                            onUpdate={onUpdate}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default TaskList;
