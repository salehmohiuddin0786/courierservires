const app = require("./src/app");
const { sequelize } = require("./src/models");

const port = process.env.PORT || 5000;
const shouldSyncDb = String(process.env.DB_SYNC).toLowerCase() === "true";

async function startServer() {
  try {
    await sequelize.authenticate();

    if (shouldSyncDb) {
      await sequelize.sync({ alter: true });
    }

    app.listen(port, () => {
      console.log(`Backend server running on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to start backend server.");

    if (error.name === "SequelizeConnectionRefusedError" || error.parent?.code === "ECONNREFUSED") {
      console.error(
        `MySQL refused the connection at ${process.env.DB_HOST || "localhost"}:${process.env.DB_PORT || 3306}.`
      );
      console.error("Start MySQL, then check DB_HOST, DB_PORT, DB_NAME, DB_USER, and DB_PASSWORD in backend/.env.");
    } else {
      console.error(error);
    }

    process.exit(1);
  }
}

startServer();
