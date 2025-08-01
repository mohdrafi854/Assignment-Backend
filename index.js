const express = require("express");
require("dotenv").config();
const app = express();


const engineerRoutes = require("./routes/engineers.routes");
const projectsRoutes = require("./routes/projects.routes");
const assignmentsRoutes = require("./routes/assignments.routes");
const authRoutes = require("./routes/auth.routes");

const cors = require("cors");
app.use(cors({
  origin: "*",
  credentials: true,
}));
app.use(express.json());

const { initializeDatabase } = require("./db/db.connect");
initializeDatabase();

app.use("/api/engineers", engineerRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/assignments", assignmentsRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend Start");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
