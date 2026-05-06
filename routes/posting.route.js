import { Router } from 'express';
import { readPosting, createPosting, updatePosting, detelePosting, readPostingById } from '../controllers/posting.controller.js';

const router = Router();

// routes
router.get('/', readPosting);
router.post('/', createPosting);
router.get('/:id', readPostingById);
router.put('/:id', updatePosting);
router.delete('/:id', detelePosting);

export default router;
