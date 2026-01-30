import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      maxlength: [100, 'Project name cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    image: {
      type: String,
      required: [true, 'Project image is required']
    },
    imagePublicId: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
