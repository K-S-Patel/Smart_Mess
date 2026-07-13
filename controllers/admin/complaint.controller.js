// export const loadComplaint = (req, res) => {
//     res.render("admin/complaint/list");
// }
// Functions ko directly import kiya {} ka use karke
import { getAllComplaints, updateComplaintToReview, resolveComplaintWithRemarks } from '../../models/admin/complaint.model.js';

// Render the complaints dashboard list
export const getComplaintsPage = async (req, res) => {
    try {
        const complaints = await getAllComplaints(); // Direct function call
        res.render('admin/complaint/complaint', { complaints });
    } catch (error) {
        console.error(error);
        res.status(500).send("Database Error fetching complaints");
    }
};

// Handle updating a complaint to 'Under Review' via fetch
export const reviewComplaint = async (req, res) => {
    try {
        const complaintId = req.params.id;
        await updateComplaintToReview(complaintId); // Direct function call
        res.json({ success: true, message: "Status updated to Under Review" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// Handle submitting the final resolution remarks form
export const resolveComplaint = async (req, res) => {
    try {
        const complaintId = req.params.id;
        const { remarks } = req.body;

        await resolveComplaintWithRemarks(complaintId, remarks); // Direct function call
        res.redirect('/admin/complaint'); 
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating complaint resolution");
    }
};