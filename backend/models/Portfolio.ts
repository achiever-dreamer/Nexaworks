import mongoose, { Schema, Document } from 'mongoose';

export interface IPortfolio extends Document {
  title: string;
  description: string;
  category: string;
  image: string;
  link?: string;
  technologies: string[];
  createdAt: Date;
  updatedAt: Date;
}

const portfolioSchema = new Schema<IPortfolio>(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
    },
    category: {
      type: String,
      enum: ['Web Design', 'E-commerce', 'Digital Marketing', 'SEO'],
      required: true,
    },
    image: {
      type: String,
      required: [true, 'Project image is required'],
    },
    link: {
      type: String,
      match: [/^https?:\/\/.+/, 'Please enter a valid URL'],
    },
    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { timestamps: true }
);

export const Portfolio = mongoose.model<IPortfolio>('Portfolio', portfolioSchema);
