const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const sequelize = require("./config/database");
const materialRoutes = require("./routes/materialRoutes");
const logger = require("./utils/logger");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8088

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use("/materials", materialRoutes);

// Sample route
app.get("/", (req, res) => {
  res.send(`Running in ${process.env.NODE_ENV || "development"} mode`);
});

// Global error handler
app.use((err, req, res, next) => {
  logger.error(`Global Error: ${err.message}`, { stack: err.stack });
  res.status(500).json({ message: "Internal Server Error" });
});

// Sync database & start server
sequelize.sync({ force: false })
  .then(() => {
    logger.info("PostgreSQL connected & database synchronized.");
    app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
  })
  .catch((err) => logger.error("Database connection error:", err));

// Graceful shutdown
process.on("SIGINT", async () => {
  logger.info("Shutting down server...");
  await sequelize.close();
  logger.info("Database connection closed.");
  process.exit(0);
});