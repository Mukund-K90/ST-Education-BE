import { Schema, model } from 'mongoose';

const courseSchema = new Schema(
  {
    image: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    duration: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

const Course = model('course', courseSchema);

export default Course;
