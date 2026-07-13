
import { StudentModel } from '../../models/admin/student.model.js';


export const loadStudent = async (req, res) => {
    try {
        const search = req.query.search || '';
        const students = await StudentModel.getAll(search);
        const metrics = await StudentModel.getMetrics();

        res.render("admin/student/list", { 
            students, 
            metrics,
            search 
        });
    } catch (error) {
        console.error("Error loading students list:", error);
        res.status(500).send("Internal Server Error");
    }
};

// Render addition layout view
export const loadAddStudent = (req, res) => {
    res.render("admin/student/addstudent");
};

// Handle submission request via Form POST
export const addStudent = async (req, res) => {
    try {
        // Simple mapping from form parameters
        await StudentModel.create(req.body);
        res.redirect("/admin/student");
    } catch (error) {
        console.error("Error creating student record:", error);
        res.status(500).send("Could not create student. Ensure fields are unique.");
    }
};

// Update record status flag on action
export const toggleStudentStatus = async (req, res) => {
    try {
        const { id, currentStatus } = req.body;
        await StudentModel.toggleStatus(id, currentStatus);
        res.redirect("/admin/student");
    } catch (error) {
        console.error("Error toggling status:", error);
        res.status(500).send("Internal status modification error");
    }
};