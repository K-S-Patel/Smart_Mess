import express from 'express';
import { getStudentComplaintsPage, addStudentComplaint } from '../../controllers/student/complaint.controller.js';

const router = express.Router();

router.get('/', getStudentComplaintsPage);
router.post('/add', addStudentComplaint);

export default router;