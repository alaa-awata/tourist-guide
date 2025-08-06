import Review from "../models/reviewModel.js";

// Create Review
export const createReview = async (req, res) => {
  try {
    const { tripId, userId, rating, comment } = req.body;

    const newReview = await Review.create({
      tripId,
      userId,
      rating,
      comment,
    });

    res.status(201).json({
      success: true,
      review: newReview,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Get Reviews for a Trip
export const getReviewsByTrip = async (req, res) => {
  try {
    const reviews = await Review.find({ tripId: req.params.tripId })
      .populate("userId", "name email") // لو حابب تجيب اسم وإيميل المستخدم
      .sort({ created: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Update Review
export const updateReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    res.status(200).json({
      success: true,
      review,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Delete Review
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
