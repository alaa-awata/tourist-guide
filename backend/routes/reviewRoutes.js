import express from "express";
import {
  createReview,
  getReviewsByTrip,
  updateReview,
  deleteReview
} from "../controllers/reviewController.js";

const router = express.Router();

router.post("/", createReview);
router.get("/trip/:tripId", getReviewsByTrip);
router.put("/:id", updateReview);
router.delete("/:id", deleteReview);

export default router;
