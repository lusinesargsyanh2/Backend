require("dotenv").config();

const http = require("http");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const parseBody = require("./utils/parseBody");
const taskRoutes = require("./routes/taskRoutes");

const PORT = process.env.PORT || 5000;

const server = http.createServer((req, res) => {
  cors()(req, res, async () => {
    res.setHeader("Content-Type", "application/json");

    try {
      if (req.method === "OPTIONS") {
        res.statusCode = 204;
        return res.end();
      }

      if (["POST", "PUT", "PATCH"].includes(req.method)) {
        req.body = await parseBody(req);
      }

      if (req.url === "/api/health" && req.method === "GET") {
        return res.end(
          JSON.stringify({
            success: true,
            message: "Task Manager API is running!",
          }),
        );
      }

      const handled = await authRoutes(req, res);
      if (handled !== false) return;

      const taskHandled = await taskRoutes(req, res);

      if (taskHandled !== false) return;

      if (handled === false) {
        res.statusCode = 404;
        return res.end(
          JSON.stringify({
            success: false,
            message: "Route not found",
          }),
        );
      }
    } catch (error) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          success: false,
          message: "Invalid request",
        }),
      );
    }
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
