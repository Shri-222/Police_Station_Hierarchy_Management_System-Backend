import express from 'express'; 
import unitController from '../controllers/unitController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/hierarchy', authMiddleware, unitController.getHierarchy);
router.post('/units', authMiddleware, unitController.createUnitController);
router.put('/units/:id', authMiddleware, unitController.updateUnitController);
router.delete('/units/:id', authMiddleware, unitController.deleteUnitController);

export default router;