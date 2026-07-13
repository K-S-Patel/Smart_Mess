// export const loadNotice = (req, res) => {
//     res.render("admin/notice/create")
// }

import { getAllNotices, createNotice } from "../../models/admin/notice.model.js";

// Load Notice List Dashboard
export const loadNoticeList = async (req, res) => {
    try {
        const notices = await getAllNotices();
        res.render("admin/notice/list", { notices });
    } catch (error) {
        console.error("Error loading notices list:", error);
        res.status(500).send("Unable to load announcement directory.");
    }
};

// Render Create Form Template view
export const loadCreateNotice = (req, res) => {
    res.render("admin/notice/create");
};

// Handle Form Submission POST Request
export const handleCreateNotice = async (req, res) => {
    try {
        const { title, description, category, publish_date } = req.body;
        
        await createNotice({
            title,
            description,
            category,
            publish_date
        });

        // Add hone ke baad dubara list screen par redirect karein
        res.redirect("/admin/notice");
    } catch (error) {
        console.error("Error creating notice entry:", error);
        res.status(500).send("Failed to publish notification database profile.");
    }
};