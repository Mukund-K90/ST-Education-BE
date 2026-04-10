import express from 'express';
import courseController from '../controllers/course.controller.js';
import adminAuth from '../middlewares/auth.middleware.js';
import { upload } from '../utils/upload.js';

const router = express.Router();

router.get('/', courseController.getCourses);

router.get('/:id', courseController.getCourse);

router.post(
  '/',
  adminAuth,
  upload.single('image'),
  courseController.createNewCourse,
);

router.put(
  '/:id',
  adminAuth,
  upload.single('image'),
  courseController.updateCourse,
);

router.delete('/:id', adminAuth, courseController.deleteCourse);

export default router;
