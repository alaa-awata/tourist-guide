import multer from 'multer';
import path from 'path';

// إعداد التخزين: وين بنحفظ الملفات وكيف بنسميها
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // مجلد التحميل
    },
    filename: function (req, file, cb) {
        // اسم الملف: timestamp + الاسم الأصلي مع صيغة extension
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    },
});

// فلتر للملفات المقبولة (صور فقط)
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Only images are allowed'));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 ميغا كحد أقصى
});

export default upload;
