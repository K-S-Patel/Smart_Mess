import express from 'express';
import { loadDashboard } from '../../controllers/admin/dashboard.controller.js'; // Adjust path if needed

const router = express.Router();

//  RIGHT: Pass the execution to your controller
router.get('/', loadDashboard);

export default router;