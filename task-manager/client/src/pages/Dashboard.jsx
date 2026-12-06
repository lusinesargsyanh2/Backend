import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/useAuth";
import api from "../services/api";

import Header from "../components/layout/Header";
import TaskList from "../components/tasks/TaskList";
import TaskFilters from "../components/tasks/TaskFilters.jsx";
import TaskSearch from "../components/tasks/TaskSearch.jsx";
import TaskStats from "../components/tasks/TaskStats.jsx";
import TaskPriorityFilter from "../components/tasks/TaskPriorityFilter.jsx";
import TaskSort from "../components/tasks/TaskSort.jsx";
import TaskModal from "../components/tasks/TaskModal";
import Toast from "../components/layout/Toast.jsx";

const initialFormData = {
  title: "",
  description: "",
  priority: "medium",
  status: "pending",
  dueDate: "",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [activePriority, setActivePriority] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [successMessage, setSuccessMessage] = useState("");

  const filteredTasks = tasks
    .filter((task) => {
      const matchesStatus =
        activeFilter === "all" || task.status === activeFilter;

      const matchesPriority =
        activePriority === "all" || task.priority === activePriority;

      const matchesSearch = (task.title || "")
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesStatus && matchesPriority && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === "default") return 0;

      // Tasks without deadlines go last
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      const dateA = new Date(a.dueDate);
      const dateB = new Date(b.dueDate);

      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

  // Fetch tasks
  useEffect(() => {
    let ignore = false;

    const loadTasks = async () => {
      try {
        const response = await api.get("/tasks");

        if (!ignore) {
          setTasks(response.data.data || []);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.response?.data?.message || "Failed to load tasks");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadTasks();

    return () => {
      ignore = true;
    };
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open create form
  const handleCreate = () => {
    setEditingTaskId(null);
    setFormData(initialFormData);
    setShowForm(true);
    setError("");
  };

  // Open edit form
  const handleEdit = (task) => {
    setEditingTaskId(task.id);

    setFormData({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    });

    setShowForm(true);
    setError("");
  };

  // Create or update task

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingTaskId) {
        const response = await api.put(`/tasks/${editingTaskId}`, formData);

        setTasks((prev) =>
          prev.map((task) =>
            task.id === editingTaskId ? response.data.data : task,
          ),
        );

        setSuccessMessage("Task updated successfully!");
      } else {
        const response = await api.post("/tasks", formData);

        setTasks((prev) => [...prev, response.data.data]);

        setSuccessMessage("Task created successfully!");
      }

      handleCancel();

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save task");
    }
  };

  // Delete task
  const handleDelete = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setError("");

    try {
      await api.delete(`/tasks/${taskId}`);

      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete task");
    }
  };

  // Close form
  const handleCancel = () => {
    setShowForm(false);
    setEditingTaskId(null);
    setFormData(initialFormData);
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Toast message={successMessage} />
      <Header user={user} onLogout={handleLogout} />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">My Tasks</h2>

            <p className="mt-2 text-gray-500">
              Manage your daily tasks in one place.
            </p>
          </div>

          <button
            onClick={handleCreate}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Add Task
          </button>
        </div>
        {error && (
          <p className="mt-6 rounded-lg bg-red-100 p-3 text-red-700">{error}</p>
        )}
        <TaskStats tasks={tasks} />
        <div className="mt-6 flex flex-wrap justify-between items-center gap-3">
          <TaskFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
          <div className="flex gap-3 items-center">
            <TaskSort sortOrder={sortOrder} onSortChange={setSortOrder} />

            <TaskPriorityFilter
              priority={activePriority}
              onPriorityChange={setActivePriority}
            />
          </div>
        </div>
        <TaskSearch search={search} onSearchChange={setSearch} />
        <TaskModal
          isOpen={showForm}
          formData={formData}
          editingTaskId={editingTaskId}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onClose={handleCancel}
        />

        {loading ? (
          <p className="mt-6 text-gray-500">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
