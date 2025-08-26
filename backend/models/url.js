import mongoose from "mongoose";


const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
    },
    redirectUrl: {
      type: String,
      required: true,
    },
    visitedUrl: [
      {
        timestamp: {
          type: Number,
        },
      },
    ],
 user: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true }
  },
  { timestamps: true }  //DOUBT

);






const URL=mongoose.model("url",urlSchema)

export {URL}