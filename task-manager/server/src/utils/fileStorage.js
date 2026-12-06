const fs = require("fs/promises");
const path = require("path");

const getFilePath = (filename) => {
  return path.join(__dirname, "../../data", filename);
};

const readData = async (filename) => {
  try {
    const filePath = getFilePath(filename);
    const data = await fs.readFile(filePath, "utf-8");

    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
};

const writeData = async (filename, data) => {
  const filePath = getFilePath(filename);

  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};

module.exports = { readData, writeData };
