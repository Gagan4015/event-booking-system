const express = require("express");
require("dotenv").config();
const port = process.env.PORT || 3000;
const { eventRouter } = require("./routes/eventRoutes");
const db = require("./db/db");
const { bookingRouter } = require("./routes/bookingRoutes");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const app = express();


const swaggerDocument = YAML.load('./swagger.yaml')
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Middleware
app.use(express.json());

// Main Routes
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM users");
    res.json({
      message: "DB connected ",
      data: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "DB error " });
  }
});

app.use("/api", eventRouter);
app.use("/api", bookingRouter);

// home route
app.use("/", (req, res) => {
  res.send("server running");
});

app.listen(port, () => {
  console.log(`server running http://localhost:${port}`);
});
