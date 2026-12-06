
const authMiddleware = require("../middleware/authMiddleware");

const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const taskRoutes = async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (!pathname.startsWith("/api/tasks")) {
    return false;
  }

  const taskId = pathname.split("/")[3];

  if (taskId) {
    req.params = { id: decodeURIComponent(taskId) };
  }

  return authMiddleware(req, res, async () => {
    if (pathname === "/api/tasks" && req.method === "GET") {
      return getTasks(req, res);
    }

    if (pathname === "/api/tasks" && req.method === "POST") {
      return createTask(req, res);
    }

    if (taskId && req.method === "GET") {
      return getTask(req, res);
    }

    if (taskId && req.method === "PUT") {
      return updateTask(req, res);
    }

    if (taskId && req.method === "DELETE") {
      return deleteTask(req, res);
    }

    const sendResponse = require("../utils/sendResponse");

    return sendResponse(res, 404, {
      success: false,
      message: "Route not found",
    });
  });
};

module.exports = taskRoutes;
