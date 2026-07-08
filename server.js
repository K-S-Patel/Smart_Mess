import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import homeRoutes from "./routes/home.routes.js";
import authRoutes from "./routes/auth.routes.js";
import adminDashboardRoutes from "./routes/admin/dashboard.routes.js";
import studentDashboardRoutes from "./routes/student/dashboard.routes.js";

import migrateDatabase from "./database/migrate.js";

const app = express();
const PORT = process.env.PORT || 3000;

// __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Body Parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static Folder
app.use(express.static(path.join(__dirname, "public")));
 
// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/", homeRoutes);
app.use("/auth", authRoutes);

app.use("/admin/dashboard", adminDashboardRoutes);

app.use("/student/dashboard", studentDashboardRoutes);

await migrateDatabase();

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});   