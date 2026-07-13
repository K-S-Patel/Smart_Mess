import { createComplaint, getAllPublicComplaints } from '../../models/student/complaint.model.js';

// Render the public complaint board
export const getStudentComplaintsPage = async (req, res) => {
    try {
        const complaints = await getAllPublicComplaints();
        // user details standard format ke liye (assumed stored in session or middleware)
        res.render('student/complaint/complaint', { complaints, user: req.user || {} });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error loading complaints board");
    }
};

// Handle new complaint submission
export const addStudentComplaint = async (req, res) => {
    try {
        const { subject, description } = req.body;
        // student_id session se aa raha hai (isStudent middleware ke through)
        const studentId = req.session?.user?.id;
        //console.log("Submitting Complaint - Data received:", { studentId, subject, description });        

        await createComplaint(studentId, subject, description);
        res.redirect('/student/complaint'); // Reload page to see the new complaint
    } catch (error) {
        console.error(error);
        res.status(500).send("Error submitting complaint");
    }
};