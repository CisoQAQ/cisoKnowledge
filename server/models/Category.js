import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    parentId: {
      type: String,
      default: null,
      index: true,
    },
    level: {
      type: Number,
      default: 1,
    },
    sort: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

categorySchema.index({ parentId: 1, sort: 1 });

export default mongoose.model('Category', categorySchema);
