const TaskForm = ({
  formData,
  editingTaskId,
  onChange,
  onSubmit,
  onCancel,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4 p-6">
      

      <input
        type="text"
        name="title"
        placeholder="Task title"
        value={formData.title}
        onChange={onChange}
        required
        className="w-full rounded-lg border p-3"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={onChange}
        rows="3"
        className="w-full rounded-lg border p-3"
      />

      <select
        name="priority"
        value={formData.priority}
        onChange={onChange}
        className="w-full rounded-lg border p-3"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select
        name="status"
        value={formData.status}
        onChange={onChange}
        className="w-full rounded-lg border p-3"
      >
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <input
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={onChange}
        className="w-full rounded-lg border p-3"
      />

      <div className="flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          {editingTaskId ? "Update Task" : "Create Task"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg bg-gray-200 px-5 py-3 text-gray-700 hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
