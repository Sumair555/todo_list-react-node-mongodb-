import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export default mongoose.model('Todo', todoSchema);
