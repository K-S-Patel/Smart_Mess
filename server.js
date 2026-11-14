import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import sessionMiddleware from "./config/session.js";

import { isStudent } from "./middleware/student.middleware.js";
import { isAdmin } from "./middleware/admin.middleware.js";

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
import loadBill from "./routes/admin/bill.routes.js"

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

app.use("/student/bill/webhook", express.raw({ type: "application/json" }));

// Body Parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session Middleware
app.use(sessionMiddleware);

// Static Folder
app.use(express.static(path.join(__dirname, "public")));
 
// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/", homeRoutes);
app.use("/auth", authRoutes);
//admin

//admin
app.use("/admin/dashboard", isAdmin, adminDashboardRoutes);
app.use("/admin/student", isAdmin, studentRoutes);
app.use("/admin/complaint", isAdmin, adminComplaintRoutes);
app.use("/admin/notice", isAdmin, adminNoticeRoutes);
app.use("/admin/menu", isAdmin, menuRoutes);
app.use("/admin/inventory", isAdmin, inventoryRoutes);
app.use("/admin/attendance", isAdmin, liveAttendaceRoutes);
app.use("/admin/bills", isAdmin, loadBill);



//student
app.use("/student/dashboard", isStudent, studentDashboardRoutes);
app.use("/student/attendance", isStudent, attendanceroutes);
app.use("/student/meal", isStudent, mealRoutes);
app.use("/student/bill", isStudent, billRoutes);
app.use("/student/notice", isStudent, noticeRoutes);
app.use("/student/complaint", isStudent, complaintRoutes);

await migrateDatabase();

// Start Server
// app.listen(PORT, '0.0.0.0'() => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });     
// const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});