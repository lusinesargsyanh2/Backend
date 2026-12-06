const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>

      <p className="mt-2 text-sm text-gray-500">
        {task.description || "No description"}
      </p>

      <div className="mt-4 space-y-2 text-sm">
        <p>
          Priority:{" "}
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              task.priority === "high"
                ? "bg-red-100 text-red-700"
                : task.priority === "medium"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-green-100 text-green-700"
            }`}
          >
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        </p>

        <p>
          Status:{" "}
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              task.status === "completed"
                ? "bg-green-100 text-green-700"
                : task.status === "in-progress"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.status === "in-progress"
              ? "In Progress"
              : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
          </span>
        </p>

        {task.dueDate && <p>Due: {task.dueDate.slice(0, 10)}</p>}
      </div>

      <div className="mt-5 flex gap-3">
        <button
          onClick={() => onEdit(task)}
          className="rounded-lg bg-yellow-500 px-4 py-2 text-sm text-white hover:bg-yellow-600"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
