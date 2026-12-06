
import mongoose, { Types, Model, HydratedDocument } from "mongoose";

export interface IPost {
  content: string;
  createdBy: Types.ObjectId;
}

export type PostDocument = HydratedDocument<IPost>;

const postSchema = new mongoose.Schema<IPost>(
  {
    content: { type: String, required: true, trim: true, minlength: 1, maxlength: 5000 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

export const PostModel =
  (mongoose.models.Post as Model<IPost>) ||
  mongoose.model<IPost>("Post", postSchema);