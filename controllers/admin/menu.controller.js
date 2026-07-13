// export const loadMenu = (req, res) => {
//     res.render("admin/menu/weaklymenu")
// }

import * as MenuModel from '../../models/admin/menu.model.js';

// Render the main menu planning matrix view
export const loadMenu = async (req, res) => {
    try {
        const menuRows = await MenuModel.getWeeklyMenu();
        
        // Group rows by day for clean nested iteration inside EJS
        const structuredMenu = {
            Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {}, Saturday: {}, Sunday: {}
        };

        menuRows.forEach(row => {
            structuredMenu[row.day][row.meal] = row;
        });

        res.render("admin/menu/weaklyMenu", { 
            menu: structuredMenu,
            title: "Menu Planner | CampusMess"
        });
    } catch (error) {
        console.error("Menu Fetch Engine Error: ", error);
        res.status(500).send("Internal Server Error processing hosteller menu matrices.");
    }
};

// Handle the inline form post edit request
export const updateMenuDetails = async (req, res) => {
    try {
        const { menu_id, items, meal_amount, start_time, end_time } = req.body;
        
        const success = await MenuModel.updateMealItem(menu_id, items, meal_amount, start_time, end_time);
        
        if (success) {
            res.redirect('/admin/menu'); // Refresh page to reflect the modification immediately
        } else {
            res.status(400).send("No modifications made. Record mapping failed.");
        }
    } catch (error) {
        console.error("Menu Update Runtime Error: ", error);
        res.status(500).send("Failed to record structural updates to targets.");
    }
};