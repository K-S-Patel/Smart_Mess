import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import homeRoutes from "./routes/home.routes.js";
import authRoutes from "./routes/auth.routes.js";
import adminDashboardRoutes from "./routes/admin/dashboard.routes.js";
import studentDashboardRoutes from "./routes/student/dashboard.routes.js";

//Admin routes
import studentRoutes from "./routes/admin/student.routes.js"
import adminComplaintRoutes from "./routes/admin/complaint.routes.js"
import adminNoticeRoutes from "./routes/admin/notice.routes.js"
import menuRoutes from "./routes/admin/menu.routes.js"
import inventoryRoutes from "./routes/admin/inventory.routes.js"
import liveAttendaceRoutes from "./routes/admin/attendance.routes.js"

//student routes
import attendanceroutes from "./routes/student/attendance.routes.js"
import mealRoutes from "./routes/student/meal.routes.js";
import billRoutes from "./routes/student/bill.routes.js";
import noticeRoutes from "./routes/student/notice.routes.js"
import complaintRoutes from "./routes/student/complaint.routes.js"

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
//admin
app.use("/admin/dashboard", adminDashboardRoutes);

//admin
app.use("/admin/student", studentRoutes);
app.use("/admin/complaint", adminComplaintRoutes)
app.use("/admin/notice", adminNoticeRoutes);
app.use("/admin/menu", menuRoutes);
app.use("/admin/inventory", inventoryRoutes);
app.use("/admin/attendance", liveAttendaceRoutes);



//student
app.use("/student/dashboard", studentDashboardRoutes);
app.use("/student/attendance", attendanceroutes);
app.use("/student/meal", mealRoutes)
app.use("/student/bill", billRoutes);
app.use("/student/notice",noticeRoutes)
app.use("/student/complaint", complaintRoutes)

await migrateDatabase();

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});     