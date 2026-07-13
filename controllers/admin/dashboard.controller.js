import * as DashboardModel from '../../models/admin/dashboard.model.js';

export const loadDashboard = async (req, res) => {
    try {
        const metrics = await DashboardModel.getDashboardMetrics();
        
        // Formatter utilities passed directly into views context
        const formatCurrency = (val) => {
            if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakhs`;
            return `₹${Number(val).toLocaleString('en-IN')}`;
        };

        const currentMeal = () => {
            const hour = new Date().getHours();
            if (hour < 11) return 'Breakfast';
            if (hour < 16) return 'Lunch';
            return 'Dinner';
        };

        res.render("admin/dashboard", { 
            metrics, 
            formatCurrency,
            currentMeal: currentMeal(),
            title: "Admin Dashboard | CampusMess"
        });
    } catch (error) {
        console.error("Dashboard Load Failure Engine Error: ", error);
        res.status(500).send("Internal Server Error configuration encountered processing dashboard metrics.");
    }
};