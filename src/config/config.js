import dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT || 8890,
  dbUrl: process.env.DB_URL,
  cloudinaryName: process.env.CLOUDINARY_CLOUD_NAME,
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
  adminEmail: process.env.ADMIN_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,
  jwtSecret:process.env.JWT_SECRET
};
