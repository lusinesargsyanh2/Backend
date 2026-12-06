const priorities = [
  { label: "All priorities", value: "all" },
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

const TaskPriorityFilter = ({ priority, onPriorityChange }) => {
  return (
    <select
      value={priority}
      onChange={(e) => onPriorityChange(e.target.value)}
      className="rounded-lg border bg-white px-3 py-2 text-sm text-gray-700"
    >
      {priorities.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
};

export default TaskPriorityFilter;
