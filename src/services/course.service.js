import Course from '../models/Course.js';

const createCourse = async (data) => {
  try {
    return await Course.create(data);
  } catch (error) {
    throw new Error(`Error in createCourse: ${error.message}`); // fixed Error.message -> error.message
  }
};

const getAllCourses = async () => {
  try {
    return await Course.find().sort({ createdAt: -1 });
  } catch (error) {
    throw new Error(`Error in getAllCourses: ${error.message}`);
  }
};

const getCourseById = async (id) => {
  try {
    return await Course.findById(id);
  } catch (error) {
    throw new Error(`Error in getCourseById: ${error.message}`);
  }
};

const updateCourse = async (id, data) => {
  try {
    return await Course.findByIdAndUpdate(id, data, { returnDocument: after });
  } catch (error) {
    throw new Error(`Error in updateCourse: ${error.message}`);
  }
};

const deleteCourse = async (id) => {
  try {
    return await Course.findByIdAndDelete(id);
  } catch (error) {
    throw new Error(`Error in deleteCourse: ${error.message}`);
  }
};

export default {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
