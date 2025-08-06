import express from "express";
import {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
  getBookingsByUser,
  getBookingsByTrip,
  debugTripReferences,
  updateBookingStatus
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", createBooking);
router.get("/", getAllBookings);
router.get("/debug/trips", debugTripReferences);
router.get("/user/:userId", getBookingsByUser); 
router.get("/trip/:tripId", getBookingsByTrip);
router.get("/:id", getBookingById);
router.put("/:id", updateBooking);
router.patch("/:id/status", updateBookingStatus);
router.delete("/:id", deleteBooking);

export default router;
