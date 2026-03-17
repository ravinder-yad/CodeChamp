const fs = require("fs");
const path = require("path");

// log file path
const logFilePath = path.join(__dirname, "../logs/server.log");

// ensure logs folder exists
if (!fs.existsSync(path.join(__dirname, "../logs"))) {
  fs.mkdirSync(path.join(__dirname, "../logs"));
}

// 🧠 Log Function
const log = (message) => {
  const time = new Date().toISOString();
  const logMessage = `[${time}] ${message}\n`;

  // console pe bhi show karo
  console.log(logMessage);

  // file me save karo
  fs.appendFile(logFilePath, logMessage, (err) => {
    if (err) {
      console.error("Log write error:", err);
    }
  });
};


// ❌ Error Logger
const errorLog = (error) => {
  const time = new Date().toISOString();
  const logMessage = `[${time}] ERROR: ${error.message}\n`;

  console.error(logMessage);

  fs.appendFile(logFilePath, logMessage, (err) => {
    if (err) {
      console.error("Error log failed:", err);
    }
  });
};


module.exports = {
  log,
  errorLog
};