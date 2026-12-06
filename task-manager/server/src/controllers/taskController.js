const { randomUUID } = require("crypto");
const { readData, writeData } = require("../utils/fileStorage");
const sendResponse = require("../utils/sendResponse");

// GET /api/tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await readData("tasks.json");

    const userTasks = tasks.filter((task) => task.userId === req.user.id);

    return sendResponse(res, 200, {
      success: true,
      data: userTasks,
    });
  } catch (error) {
    console.error(error);

    return sendResponse(res, 500, {
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};

// GET /api/tasks/:id
const getTask = async (req, res) => {
  try {
    const tasks = await readData("tasks.json");

    const task = tasks.find(
      (task) => task.id === req.params.id && task.userId === req.user.id,
    );

    if (!task) {
      return sendResponse(res, 404, {
        success: false,
        message: "Task not found",
      });
    }

    return sendResponse(res, 200, {
      success: true,
      data: task,
    });
  } catch (error) {
    console.error(error);

    return sendResponse(res, 500, {
      success: false,
      message: "Failed to fetch task",
    });
  }
};

// POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;

    if (!title || !title.trim()) {
      return sendResponse(res, 400, {
        success: false,
        message: "Task title is required",
      });
    }

    const tasks = await readData("tasks.json");

    const newTask = {
      id: randomUUID(),
      userId: req.user.id,
      title: title.trim(),
      description: description || "",
      priority: priority || "medium",
      status: status || "pending",
      dueDate: dueDate || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    tasks.push(newTask);

    await writeData("tasks.json", tasks);

    return sendResponse(res, 201, {
      success: true,
      message: "Task created successfully",
      data: newTask,
    });
  } catch (error) {
    console.error(error);

    return sendResponse(res, 500, {
      success: false,
      message: "Failed to create task",
    });
  }
};

// PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const tasks = await readData("tasks.json");

    const taskIndex = tasks.findIndex(
      (task) => task.id === req.params.id && task.userId === req.user.id,
    );

    if (taskIndex === -1) {
      return sendResponse(res, 404, {
        success: false,
        message: "Task not found",
      });
    }

    const { title, description, priority, status, dueDate } = req.body;

    const updatedTask = {
      ...tasks[taskIndex],
      ...(title !== undefined && { title: title.trim() }),
      ...(description !== undefined && { description }),
      ...(priority !== undefined && { priority }),
      ...(status !== undefined && { status }),
      ...(dueDate !== undefined && { dueDate }),
      updatedAt: new Date().toISOString(),
    };

    if (!updatedTask.title) {
      return sendResponse(res, 400, {
        success: false,
        message: "Task title cannot be empty",
      });
    }

    tasks[taskIndex] = updatedTask;

    await writeData("tasks.json", tasks);

    return sendResponse(res, 200, {
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    console.error(error);

    return sendResponse(res, 500, {
      success: false,
      message: "Failed to update task",
    });
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const tasks = await readData("tasks.json");

    const taskIndex = tasks.findIndex(
      (task) => task.id === req.params.id && task.userId === req.user.id,
    );

    if (taskIndex === -1) {
      return sendResponse(res, 404, {
        success: false,
        message: "Task not found",
      });
    }

    tasks.splice(taskIndex, 1);

    await writeData("tasks.json", tasks);

    return sendResponse(res, 200, {
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return sendResponse(res, 500, {
      success: false,
      message: "Failed to delete task",
    });
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
