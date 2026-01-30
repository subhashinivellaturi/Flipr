import mongoose from 'mongoose';

const clientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: [100, 'Client name cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Client description is required'],
      trim: true,
      maxlength: [300, 'Description cannot exceed 300 characters']
    },
    designation: {
      type: String,
      required: [true, 'Client designation is required'],
      trim: true,
      maxlength: [100, 'Designation cannot exceed 100 characters']
    },
    image: {
      type: String,
      required: [true, 'Client image is required']
    },
    imagePublicId: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model('Client', clientSchema);
