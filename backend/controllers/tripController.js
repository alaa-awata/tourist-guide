import Trip from "../models/Trip.js";
import fs from 'fs';
import path from 'path';

// CREATE - موجودة مسبقاً (مراجعتها إذا حابب)
export const createTrip = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      climate,
      governorate,
      status,
      price,
    } = req.body;

    // ✅ location parsing
    const parsedLocation =
      typeof req.body.location === "string"
        ? JSON.parse(req.body.location)
        : req.body.location;

    if (
      !parsedLocation?.lat ||
      !parsedLocation?.lng ||
      !req.body.address
    ) {
      return res.status(400).json({ message: 'Location lat/lng and address are required' });
    }

    const location = {
      type: 'Point',
      coordinates: [parsedLocation.lng, parsedLocation.lat],
      address: req.body.address,
    };

    // ✅ images
    const images =
      req.files && req.files.length > 0
        ? req.files.map((file) => `/uploads/${file.filename}`)
        : [];

    // ✅ إنشاء الرحلة
    const trip = await Trip.create({
      title,
      description,
      category,
      climate,
      governorate,
      status: status || 'pending',
      price: parseFloat(price), // تأكدي من أنه رقم
      createdBy: req.user._id,
      location,
      images,
    });

    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ - Get all trips (list)
export const getTrips = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);
    const skip = (pageNumber - 1) * limitNumber;

    // حساب عدد الرحلات الكلي
    const totalItems = await Trip.countDocuments();

    // جلب الرحلات مع pagination
    const trips = await Trip.find()
      .skip(skip)
      .limit(limitNumber)
      .populate("createdBy", "name email")
      .exec();

    const totalPages = Math.ceil(totalItems / limitNumber);

    res.json({
      trips,
      pagination: {
        totalItems,
        totalPages,
        currentPage: pageNumber,
        pageSize: limitNumber,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ - Get trip by id
export const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE trip
export const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    if (
      trip.createdBy.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this trip" });
    }

    const { title, description, category, climate, governorate, status } =
      req.body;

    if (title) trip.title = title;
    if (description) trip.description = description;
    if (category) trip.category = category;
    if (climate) trip.climate = climate;
    if (governorate) trip.governorate = governorate;
    if (status) trip.status = status;

    if (req.body.location) {
      trip.location = JSON.parse(req.body.location);
    }

    let imagesToDelete = [];

    if (req.body.imagesToDelete) {
      imagesToDelete = JSON.parse(req.body.imagesToDelete);
    }

    // حذف الصور من الـ DB
    trip.images = trip.images.filter(
      (img) => !imagesToDelete.includes(img)
    );

    // حذف الصور من المجلد الفعلي
    if (imagesToDelete.length > 0) {
      imagesToDelete.forEach((imgPath) => {
        const filePath = path.join(process.cwd(), 'uploads', path.basename(imgPath));
        if (fs.existsSync(filePath)) {
          fs.unlink(filePath, (err) => {
            if (err) {
              console.error('Failed to delete file:', filePath, err);
            } else {
              console.log('Deleted file:', filePath);
            }
          });
        } else {
          console.log('File not found, skip delete:', filePath);
        }
      });
    }

    let newImages = [];

    if (req.files && req.files.length > 0) {
      newImages = req.files.map((file) => `/uploads/${file.filename}`);
    }

    trip.images.push(...newImages);

    const updatedTrip = await trip.save();

    res.json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE trip 
export const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    if (trip.createdBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this trip" });
    }

    await trip.deleteOne();

    res.json({ message: "Trip removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTripsFiltered = async (req, res) => {
  try {
    const {
      category,
      governorate,
      climate,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (category) {
      const categories = category.split(",");
      filter.category = { $in: categories };
    }
    if (governorate) {
      const governorates = governorate.split(",");
      filter.governorate = { $in: governorates };
    }
    if (climate) {
      const climates = climate.split(",");
      filter.climate = { $in: climates };
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // تحويل page و limit إلى أرقام صحيحة
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);

    const skip = (pageNumber - 1) * limitNumber;

    // حساب عدد النتائج الكلي للفلتر
    const totalItems = await Trip.countDocuments(filter);

    // جلب النتائج مع pagination
    console.log("فلتر البحث:", filter);
    const trips = await Trip.find(filter)
      .skip(skip)
      .limit(limitNumber)
      .populate("createdBy", "name email")
      .exec();

    const totalPages = Math.ceil(totalItems / limitNumber);

    res.json({
      trips,
      pagination: {
        totalItems,
        totalPages,
        currentPage: pageNumber,
        pageSize: limitNumber,
      },
    });
  } catch (error) {
    console.error("فشل في جلب الرحلات:", error);
    res.status(500).json({ message: error.message });
  }
};


export const updateTripStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Validate status value
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Trip status updated successfully",
      trip,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
