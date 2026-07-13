import express from 'express';
import { getComplaintsPage, reviewComplaint, resolveComplaint } from '../../controllers/admin/complaint.controller.js';

const router = express.Router();

router.get('/', getComplaintsPage);
router.post('/:id/review', reviewComplaint);
router.post('/:id/resolve', resolveComplaint);

export default router;