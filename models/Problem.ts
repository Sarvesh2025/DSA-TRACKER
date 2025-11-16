import mongoose, { Schema, Document } from 'mongoose';

export interface IProblem extends Document {
  title: string;
  url: string;
  mainCategory: string;
  subCategory: string;
  categoryPath: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProblemSchema = new Schema<IProblem>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
    },
    mainCategory: {
      type: String,
      required: true,
    },
    subCategory: {
      type: String,
      required: true,
    },
    categoryPath: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
ProblemSchema.index({ mainCategory: 1, subCategory: 1 });
ProblemSchema.index({ title: 'text' });

export default mongoose.models.Problem || mongoose.model<IProblem>('Problem', ProblemSchema);

