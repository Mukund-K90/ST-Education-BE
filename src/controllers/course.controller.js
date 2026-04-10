import courseService from '../services/course.service.js';
import { destroyFile } from '../utils/upload.js';
import httpStatus from 'http-status';

const createNewCourse = async (req, res) => {
  try {
    const payload = req.body;
    const image = req?.file?.path;

    if (!image) {
      return res.status(httpStatus.BAD_REQUEST).json({
        success: false,
        message: 'Course image is required.',
      });
    }

    payload.image = image;
    const course = await courseService.createCourse(payload);

    if (!course) {
      return res.status(httpStatus.CONFLICT).json({
        success: false,
        message: 'Failed to add new course.',
      });
    }

    return res.status(httpStatus.CREATED).json({
      success: true,
      message: 'Course added successfully.',
      data: course,
    });
  } catch (error) {
    console.error(error);
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

const getCourses = async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();

    return res.status(httpStatus.OK).json({
      success: true,
      message: 'Courses fetched successfully.',
      data: courses,
    });
  } catch (error) {
    console.error(error);
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

const getCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await courseService.getCourseById(id);

    if (!course) {
      return res.status(httpStatus.NOT_FOUND).json({
        success: false,
        message: 'Course not found.',
      });
    }

    return res.status(httpStatus.OK).json({
      success: true,
      message: 'Course fetched successfully.',
      data: course,
    });
  } catch (error) {
    console.error(error);
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const existing = await courseService.getCourseById(id);
    if (!existing) {
      return res.status(httpStatus.NOT_FOUND).json({
        success: false,
        message: 'Course not found.',
      });
    }

    if (req?.file?.path) {
      await destroyFile(existing.image);
      payload.image = req.file.path;
    }

    const updated = await courseService.updateCourse(id, payload);

    return res.status(httpStatus.OK).json({
      success: true,
      message: 'Course updated successfully.',
      data: updated,
    });
  } catch (error) {
    console.error(error);
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await courseService.getCourseById(id);
    if (!existing) {
      return res.status(httpStatus.NOT_FOUND).json({
        success: false,
        message: 'Course not found.',
      });
    }

    await destroyFile(existing.image);
    await courseService.deleteCourse(id);

    return res.status(httpStatus.OK).json({
      success: true,
      message: 'Course deleted successfully.',
    });
  } catch (error) {
    console.error(error);
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

export default {
  createNewCourse,
  getCourses,
  getCourse,
  updateCourse,
  deleteCourse,
};  