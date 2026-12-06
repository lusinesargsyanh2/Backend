const TaskSearch = ({ search, onSearchChange }) => {
  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
      className="mt-6 w-full rounded-lg border bg-white p-3 outline-none focus:border-blue-500"
    />
  );
};

export default TaskSearch;
