import express from 'express';
import {
    createTrip,
    getTrips,
    getTripById,
    updateTrip,
    deleteTrip,
    getTripsFiltered,
    updateTripStatus
} from '../controllers/tripController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

// GET all trips 
router.get('/', getTrips);

// GET trips with filters
router.get('/filtered', getTripsFiltered);

// GET trip by ID 
router.get('/:id', getTripById);

// POST create trip 
router.post('/', protect, upload.array('images', 10), createTrip);

router.put('/:id', protect, upload.array('images', 10), updateTrip);

router.put("/status/:id", updateTripStatus);
// DELETE trip 
router.delete('/:id', protect, deleteTrip);


export default router;
