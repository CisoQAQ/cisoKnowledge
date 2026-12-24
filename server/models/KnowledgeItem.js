import mongoose from 'mongoose';

const knowledgeItemSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      index: true,
    },
    subcategory: {
      type: String,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    keywords: {
      type: [String],
      default: [],
    },
    summary: {
      type: String,
      default: '',
    },
    content: {
      type: String,
      default: '',
    },
    examples: {
      type: String,
      default: '',
    },
    related: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

knowledgeItemSchema.index({ title: 'text', summary: 'text', content: 'text', keywords: 'text' });

export default mongoose.model('KnowledgeItem', knowledgeItemSchema);
