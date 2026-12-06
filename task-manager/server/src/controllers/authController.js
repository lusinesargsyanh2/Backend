const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readData, writeData } = require("../utils/fileStorage");

const sendResponse = require("../utils/sendResponse");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return sendResponse(res, 400, {
        success: false,
        message: "All fields are required",
      });
    }

    const users = await readData("users.json");

    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      return sendResponse(res, 409, {
        success: false,
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
    };

    users.push(newUser);

    await writeData("users.json", users);

    sendResponse(res, 201, {
      success: true,
      message: "Registration successful",
    });
  } catch (error) {
    sendResponse(res, 500, {
      success: false,
      message: "Server error",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendResponse(res, 400, {
        success: false,
        message: "Email and password are required",
      });
    }

    const users = await readData("users.json");

    const user = users.find((user) => user.email === email);

    if (!user) {
      return sendResponse(res, 401, {
        success: false,
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return sendResponse(res, 401, {
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    sendResponse(res, 200, {
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    sendResponse(res, 500, {
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { register, login };
