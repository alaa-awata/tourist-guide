import Booking from "../models/Booking.js";
import mongoose from "mongoose";

// Create new booking
export const createBooking = async (req, res) => {
  try {
    const {
      userId,
      tripId,
      seatsBooked,
      totalPrice,
      paymentInfo,
    } = req.body;

    const booking = await Booking.create({
      userId,
      tripId,
      seatsBooked,
      totalPrice,
      paymentInfo: {
        ...paymentInfo,
        paidAt:
          paymentInfo?.paymentStatus === "Paid" ? new Date() : undefined,
      },
    });

    res.status(201).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Get all bookings
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId")
      .populate("tripId");
    
    // Debug: Check which bookings have null tripId
    const bookingsWithNullTrips = bookings.filter(booking => !booking.tripId);
    const bookingsWithValidTrips = bookings.filter(booking => booking.tripId);
    
    console.log(`Total bookings: ${bookings.length}`);
    console.log(`Bookings with null tripId: ${bookingsWithNullTrips.length}`);
    console.log(`Bookings with valid tripId: ${bookingsWithValidTrips.length}`);
    
    if (bookingsWithNullTrips.length > 0) {
      console.log("Bookings with null tripId:", bookingsWithNullTrips.map(b => b._id));
    }
    
    res.status(200).json({
      success: true,
      bookings,
      debug: {
        totalBookings: bookings.length,
        bookingsWithNullTrips: bookingsWithNullTrips.length,
        bookingsWithValidTrips: bookingsWithValidTrips.length
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Get single booking
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("userId")
      .populate("tripId");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Update booking
export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Delete booking
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Get bookings for a specific user
export const getBookingsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const bookings = await Booking.find({ userId })
      .populate("tripId");

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Get bookings for a specific trip
export const getBookingsByTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    const bookings = await Booking.find({ tripId })
      .populate("userId");

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Debug function to check trip references
export const debugTripReferences = async (req, res) => {
  try {
    const bookings = await Booking.find().select('tripId');
    const tripIds = bookings.map(booking => booking.tripId);
    
    // Check which tripIds exist in the Trip collection
    const Trip = mongoose.model('Trip');
    const existingTrips = await Trip.find({ _id: { $in: tripIds } }).select('_id title');
    const existingTripIds = existingTrips.map(trip => trip._id.toString());
    
    const missingTripIds = tripIds.filter(tripId => 
      !existingTripIds.includes(tripId.toString())
    );
    
    res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      uniqueTripIds: [...new Set(tripIds.map(id => id.toString()))].length,
      existingTrips: existingTrips.length,
      missingTripIds: missingTripIds.length,
      missingTripIdsList: missingTripIds,
      existingTripsList: existingTrips
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// Update booking status
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    // Validate status
    if (!["Pending", "Confirmed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be either 'Pending' or 'Confirmed'",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("userId").populate("tripId");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};