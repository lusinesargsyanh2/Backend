const sortOptions = [
  { label: "Default order", value: "default" },
  { label: "Deadline: Earliest first", value: "asc" },
  { label: "Deadline: Latest first", value: "desc" },
];

const TaskSort = ({ sortOrder, onSortChange }) => {
  return (
    <select
      value={sortOrder}
      onChange={(e) => onSortChange(e.target.value)}
      className="rounded-lg border bg-white px-3 py-2 text-sm text-gray-700"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default TaskSort;
